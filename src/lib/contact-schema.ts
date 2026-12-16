import "server-only";
import { z } from "zod";
import { contactMessages as en } from "@/content/en/ui";
import { contactMessages as ro } from "@/content/ro/ui";
import { limits, serviceOptions } from "@/lib/contact-options";
import { locales, type Locale } from "@/lib/i18n";

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

// Strip control characters (except newlines in the message) so nothing odd reaches the email.
const clean = (value: string) => value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const oneLine = (value: string) => clean(value).replace(/[\r\n]+/g, " ");

/**
 * The language the form was sent from: only "ro" or "en". It changes nothing but the wording of
 * the messages, so anything else (missing, tampered) falls back to Romanian.
 */
export const contactLocaleSchema = z.enum(locales).catch("ro");

// The same rules in both languages; only the messages differ.
function buildSchema(m: typeof ro) {
  return z.object({
    name: z
      .string()
      .transform(oneLine)
      .pipe(z.string().min(2, m.nameMin).max(limits.name, m.nameMax)),
    email: z
      .string()
      .transform(oneLine)
      .pipe(z.email(m.emailInvalid).max(limits.email, m.emailMax)),
    phone: z
      .string()
      .transform(oneLine)
      .pipe(
        z
          .string()
          .max(limits.phone, m.phoneMax)
          .regex(/^[+0-9 ()./-]*$/, m.phoneFormat),
      ),
    service: z.enum(serviceValues, m.service),
    message: z
      .string()
      .transform(clean)
      .pipe(z.string().min(10, m.messageMin).max(limits.message, m.messageMax)),
    consent: z.literal("on", m.consent),
  });
}

const schemas = { ro: buildSchema(ro), en: buildSchema(en) };
const messages = { ro, en };

export function contactSchemaFor(locale: Locale) {
  return schemas[locale];
}

/** Form-level messages (rate limit, spam check, delivery) in the given language. */
export function contactMessagesFor(locale: Locale) {
  return messages[locale];
}

export type ContactInput = z.infer<ReturnType<typeof buildSchema>>;
