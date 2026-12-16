import "server-only";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const allowedHosts = new Set(["pilonstudio.ro", "pilonstudio.com"]);
if (process.env.NODE_ENV === "development") {
  for (const host of ["localhost", "en.localhost", "127.0.0.1"]) allowedHosts.add(host);
}

const secretKey = () => process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";

// In production the check is mandatory: a missing secret is a configuration mistake, not a
// reason to let submissions through. Local work and dry runs (CONTACT_DRY_RUN=true, where no
// email is sent) may leave the keys empty, as documented in .env.example.
const turnstileMandatory = () => process.env.NODE_ENV === "production" && process.env.CONTACT_DRY_RUN !== "true";

export type TurnstileResult = "passed" | "skipped" | "failed" | "misconfigured";

// Server-side check of the Turnstile token. Fails closed: any network or parsing problem
// counts as a failed verification, and so does a missing secret in production.
export async function checkTurnstile(token: string, ip?: string): Promise<TurnstileResult> {
  const secret = secretKey();
  if (!secret) {
    if (!turnstileMandatory()) return "skipped";
    console.error("[turnstile] TURNSTILE_SECRET_KEY is not set in production: submission rejected");
    return "misconfigured";
  }
  if (!token || token.length > 2048) return "failed";

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch(VERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return "failed";
    const data = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    if (data.success !== true) return "failed";
    // Cloudflare's public test key returns example.com and no action. Never accept it for delivery.
    if (process.env.CONTACT_DRY_RUN === "true" && secret === "1x0000000000000000000000000000000AA" && data.hostname === "example.com") {
      return "passed";
    }
    return data.action === "contact" && allowedHosts.has(data.hostname ?? "") ? "passed" : "failed";
  } catch {
    return "failed";
  }
}
