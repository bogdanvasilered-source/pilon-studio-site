import "server-only";
import { Resend } from "resend";
import { site } from "@/config/site";
import { serviceOptions } from "@/lib/contact-options";
import type { ContactInput } from "@/lib/contact-schema";

export type SendResult = { ok: true; dryRun: boolean } | { ok: false };

// Sends the enquiry as plain text (never HTML built from user input).
// CONTACT_DRY_RUN=true skips sending, for local tests without real keys.
export async function sendContactEmail(input: ContactInput): Promise<SendResult> {
  if (process.env.CONTACT_DRY_RUN === "true") {
    // Deliberately no personal data in logs.
    console.info("[contact] dry run: enquiry accepted, email not sent");
    return { ok: true, dryRun: true };
  }

  // Trimmed: values pasted into a dashboard easily pick up stray spaces.
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) {
    console.error("[contact] email is not configured (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL)");
    return { ok: false };
  }

  const serviceLabel = serviceOptions.find((o) => o.value === input.service)?.label ?? input.service;
  const text = [
    `Cerere nouă de pe ${site.name}`,
    "",
    `Nume: ${input.name}`,
    `Email: ${input.email}`,
    `Telefon: ${input.phone || "-"}`,
    `Serviciu: ${serviceLabel}`,
    "",
    "Mesaj:",
    input.message,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: input.email,
      subject: `Cerere nouă: ${serviceLabel}`,
      text,
    });
    if (error) {
      console.error(`[contact] email provider rejected the message: ${error.name}`);
      return { ok: false };
    }
    return { ok: true, dryRun: false };
  } catch {
    console.error("[contact] email provider unreachable");
    return { ok: false };
  }
}
