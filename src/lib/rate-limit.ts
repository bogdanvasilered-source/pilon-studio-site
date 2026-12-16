import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Rate limiting for the forms. Two layers:
//
// 1. Instance memory (always on): 5 requests per 10 minutes per key. Every server instance has
//    its own memory and instances come and go, so on Cloudflare this is a speed bump against a
//    single noisy client, not a shared limit.
// 2. Cloudflare Workers Rate Limiting binding (`CONTACT_RATE_LIMITER` in wrangler.jsonc), when it
//    exists: counters shared by the Worker's instances in one Cloudflare location. The binding
//    only supports 10 s or 60 s periods, so it caps bursts (5 per minute per key) while the
//    memory layer keeps the longer window. Without the binding (`next start`, tests, a config
//    without it) only layer 1 runs.
//
// Turnstile stays the real barrier against bots; these limits bound what one address can do.

export interface RateLimiter {
  /** Returns true when the request is allowed. */
  allow(key: string): Promise<boolean>;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_KEYS = 5000;
// When the map is full, shrink to this size in one pass so the cleanup does not run on every request.
const TRIM_TO = Math.floor(MAX_KEYS * 0.9);

class InstanceMemoryLimiter implements RateLimiter {
  // Insertion order = order of last activity (entries are re-inserted on every hit).
  private hits = new Map<string, number[]>();

  async allow(key: string) {
    const now = Date.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
    const allowed = recent.length < MAX_PER_WINDOW;
    if (allowed) recent.push(now);
    this.hits.delete(key);
    this.hits.set(key, recent);
    if (this.hits.size > MAX_KEYS) this.trim(now);
    return allowed;
  }

  // Keeps memory bounded without ever forgetting everything: a flood of new keys must not
  // unblock an address that already used its budget.
  private trim(now: number) {
    // 1. Entries whose window has passed carry no information.
    for (const [key, times] of this.hits) {
      if (times.length === 0 || now - times[times.length - 1] >= WINDOW_MS) this.hits.delete(key);
    }
    // 2. Then the least recently active entries that are still under the limit.
    for (const [key, times] of this.hits) {
      if (this.hits.size <= TRIM_TO) return;
      if (times.length < MAX_PER_WINDOW) this.hits.delete(key);
    }
    // 3. Only blocked entries are left: drop the least recently active ones.
    for (const key of this.hits.keys()) {
      if (this.hits.size <= TRIM_TO) return;
      this.hits.delete(key);
    }
  }
}

// The part of the Workers Rate Limiting binding this file uses.
type RateLimitBinding = { limit(options: { key: string }): Promise<{ success: boolean }> };

declare global {
  interface CloudflareEnv {
    CONTACT_RATE_LIMITER?: RateLimitBinding;
  }
}

function sharedBinding(): RateLimitBinding | undefined {
  try {
    // Sync mode: returns the context of the running Worker (or of `next dev`) and throws
    // everywhere else, e.g. under `next start`, where the memory limiter is the only layer.
    return getCloudflareContext().env.CONTACT_RATE_LIMITER;
  } catch {
    return undefined;
  }
}

class LayeredLimiter implements RateLimiter {
  private memory = new InstanceMemoryLimiter();
  private warned = false;

  private memoryOnly() {
    if (!this.warned && process.env.NODE_ENV === "production") {
      console.error("[rate-limit] shared limiter unavailable, using instance memory only");
      this.warned = true;
    }
    return true;
  }

  async allow(key: string) {
    if (!(await this.memory.allow(key))) return false;
    const binding = sharedBinding();
    if (!binding) return this.memoryOnly();
    try {
      return (await binding.limit({ key })).success;
    } catch {
      // The shared limiter is an extra layer: if it is unavailable, the memory verdict stands.
      return this.memoryOnly();
    }
  }
}

const limiter: RateLimiter = new LayeredLimiter();

export function getRateLimiter(): RateLimiter {
  return limiter;
}

// Keys are hashed so raw IP addresses are never kept, even in memory. `scope` gives each form
// its own budget, so a sent contact message does not count against the preferences form.
export async function rateLimitKey(ip: string, scope: "contact" | "personalizeaza" = "contact") {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${scope}:${ip}`));
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}
