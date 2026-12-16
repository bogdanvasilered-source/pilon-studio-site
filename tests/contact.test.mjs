import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

// Run the actual server modules without a Next runtime or external network access.
function load(path, imports, globals = {}) {
  const exports = {};
  const source = readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  });
  runInNewContext(outputText, {
    exports, require: (id) => imports[id], process: { env: { NODE_ENV: "production" } },
    URLSearchParams, AbortSignal, console: { warn() {}, error() {} }, ...globals,
  });
  return exports;
}

test("Turnstile requires success, contact action and an exact site hostname", async () => {
  let answer;
  const { checkTurnstile } = load("lib/turnstile.ts", {}, {
    process: { env: { NODE_ENV: "production", TURNSTILE_SECRET_KEY: "test" } },
    fetch: async () => ({ ok: true, json: async () => answer }),
  });
  const valid = { success: true, hostname: "pilonstudio.ro", action: "contact" };
  for (const hostname of ["pilonstudio.ro", "pilonstudio.com"]) {
    answer = { ...valid, hostname };
    assert.equal(await checkTurnstile("token"), "passed");
  }
  for (const invalid of [{ success: false }, { action: undefined }, { action: "other" },
    { hostname: "localhost" }, { hostname: "example.com" }, { hostname: undefined }]) {
    answer = { ...valid, ...invalid };
    assert.equal(await checkTurnstile("token"), "failed");
  }
});

test("blocked and dry-run submissions retain the form and never report delivery", async () => {
  let allowed = true;
  let dryRun = true;
  let calls = 0;
  const { submitContact } = load("features/contact/actions.ts", {
    "next/headers": { headers: async () => new Headers() },
    "@/lib/contact-schema": {
      contactLocaleSchema: { parse: () => "ro" },
      contactMessagesFor: () => ({ tooFast: "wait", generic: "error", rateLimited: "limit", dryRun: "test" }),
      contactSchemaFor: () => ({ safeParse: (data) => ({ success: true, data }) }),
    },
    "@/lib/rate-limit": { getRateLimiter: () => ({ allow: () => allowed }), rateLimitKey: () => "key" },
    "@/lib/turnstile": { checkTurnstile: () => "passed" },
    "@/lib/email": { sendContactEmail: () => { calls++; return { ok: true, dryRun }; } },
  });
  const data = new FormData();
  data.set("message", "Keep this message");
  data.set("service", "altceva");
  data.set("consent", "on");
  const check = async (reason) => {
    const state = await submitContact({}, data);
    assert.equal(state.status, "error");
    assert.equal(state.message, reason);
    for (const key of ["message", "service", "consent"]) assert.equal(state.values[key], data.get(key));
  };
  await check("wait");
  data.set("fillMs", "2999");
  await check("wait");
  data.set("fillMs", "3000");
  data.set("website", "filled");
  await check("error");
  data.delete("website");
  allowed = false;
  await check("limit");
  assert.equal(calls, 0);
  allowed = true;
  await check("test");
  dryRun = false;
  assert.equal((await submitContact({}, data)).status, "success");
  assert.equal(calls, 2);
});

test("the shared limiter can deny and a missing binding warns once without disabling local limits", async () => {
  const env = { CONTACT_RATE_LIMITER: { limit: async () => ({ success: false }) } };
  const warnings = [];
  const { getRateLimiter } = load("lib/rate-limit.ts", {
    "@opennextjs/cloudflare": { getCloudflareContext: () => ({ env }) },
  }, { console: { error: (message) => warnings.push(message) } });
  const limiter = getRateLimiter();
  assert.equal(await limiter.allow("blocked"), false);
  delete env.CONTACT_RATE_LIMITER;
  for (let n = 0; n < 5; n++) assert.equal(await limiter.allow("local"), true);
  assert.equal(await limiter.allow("local"), false);
  assert.equal(warnings.length, 1);
});
