import { services } from "@/content/ro/services";

// Shared by the form (client) and the schema (server). Kept free of Zod so the
// validation library stays out of the browser bundle.

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "altceva", label: "Altceva sau încă nu știu" },
] as const;

// Limits are generous for real people and tight enough to stop abuse.
export const limits = { name: 100, email: 200, phone: 30, message: 3000 } as const;

export type ContactField = "name" | "email" | "phone" | "service" | "message" | "consent";

export type ContactState = {
  status: "idle" | "invalid" | "error" | "success";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};
