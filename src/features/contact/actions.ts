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

  const raw = {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    service: text("service"),
    message: text("message"),
    consent: text("consent"),
  };
  // Restore only the visible fields, even on early rejection. Never echo a challenge token.
  const values = Object.fromEntries(Object.entries(raw).map(([k, val]) => [k, val.slice(0, 3000)]));

  if (text("website") !== "") {
    blocked("honeypot");
    return { status: "error", message: m.generic, values };
  }
  // A client-side timing hint, independent of clock skew. Autofill users can retry.
  const fillMs = Number(text("fillMs"));
  if (!Number.isFinite(fillMs) || fillMs < MIN_FILL_MS) {
    blocked("too-fast");
    return { status: "error", message: m.tooFast, values };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("cf-connecting-ip") ??
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (!(await getRateLimiter().allow(await rateLimitKey(ip)))) {
    blocked("rate-limit");
    return { status: "error", message: m.rateLimited, values };
  }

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
  if (result.dryRun) return { status: "error", message: m.dryRun, values };

  return { status: "success" };
}
