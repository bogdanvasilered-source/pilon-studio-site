"use server";

import { headers } from "next/headers";
import type { ContactField, ContactState } from "@/lib/contact-options";
import { contactLocaleSchema, contactMessagesFor, contactSchemaFor } from "@/lib/contact-schema";
import { sendContactEmail } from "@/lib/email";
import { getRateLimiter, rateLimitKey } from "@/lib/rate-limit";
import { checkTurnstile } from "@/lib/turnstile";

const MIN_FILL_MS = 3000;

// One short line per blocked submission, so Cloudflare observability shows abuse. The reason is
// one of a fixed set of words: never log anything the visitor typed, nor their address.
function blocked(reason: "honeypot" | "too-fast" | "rate-limit" | "turnstile") {
  console.warn(`[contact] blocked: ${reason}`);
}

// This endpoint is public: anyone can POST to it without the form. Every input is untrusted.
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const text = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  // The page's language ("ro" or "en", anything else counts as "ro"): it only picks the wording.
  const locale = contactLocaleSchema.parse(text("locale"));
  const m = contactMessagesFor(locale);

  // Honeypot and fill time: bots get a normal-looking success and nothing is sent.
  if (text("website") !== "") {
    blocked("honeypot");
    return { status: "success" };
  }
  // The form stamps `startedAt` when it loads. Missing, empty, zero, not a number or in the
  // future all count as "too fast": only a real past timestamp can pass.
  const startedAt = Number(text("startedAt"));
  const filledLongEnough = Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt >= MIN_FILL_MS;
  if (!filledLongEnough) {
    blocked("too-fast");
    return { status: "success" };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("cf-connecting-ip") ??
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (!(await getRateLimiter().allow(await rateLimitKey(ip)))) {
    blocked("rate-limit");
    return { status: "error", message: m.rateLimited };
  }

  const raw = {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    service: text("service"),
    message: text("message"),
    consent: text("consent"),
  };
  // Echoed back so a failed submission keeps what the person typed. Capped to the field limits.
  const values = Object.fromEntries(Object.entries(raw).map(([k, val]) => [k, val.slice(0, 3000)]));

  const parsed = contactSchemaFor(locale).safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField | undefined;
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { status: "invalid", message: m.invalid, fieldErrors, values };
  }

  // "skipped" happens only outside production (or in a dry run) with no secret key set; in
  // production a missing key rejects the submission and turnstile.ts logs the configuration error.
  const turnstile = await checkTurnstile(text("cf-turnstile-response"), ip === "unknown" ? undefined : ip);
  if (turnstile === "failed" || turnstile === "misconfigured") {
    if (turnstile === "failed") blocked("turnstile");
    return { status: "error", message: m.turnstile, values };
  }

  const result = await sendContactEmail(parsed.data);
  if (!result.ok) return { status: "error", message: m.generic, values };

  return { status: "success" };
}
