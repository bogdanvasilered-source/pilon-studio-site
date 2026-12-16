import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { assetHeaders, scriptHashes } from "../scripts/security.mjs";
import { hardenResponse } from "../worker/policy.mjs";

const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'";
const manifest = { csp, pages: { "/": "'ro'", "/en": "'en'", "/en/contact": "'contact'", "/_not-found": "'404'" } };

test("only executable inline scripts in the build are hashed, once per body", () => {
  const script = "<script>abc</script>";
  const html = script + '<script type="module">abc</script >' +
    '<script type="application/ld+json">{}</script><script src="/one.js"></script><!--<script>skip</script>-->';
  assert.equal(scriptHashes(html), "'sha256-ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0='");
});

test("Worker selects a build policy without reading the HTML stream", async () => {
  for (const [url, status, expected] of [
    ["https://pilonstudio.ro/", 200, " 'ro'"],
    ["https://pilonstudio.com/", 200, " 'en'"],
    ["https://pilonstudio.com/contact/?x=1", 200, " 'contact'"],
    ["https://pilonstudio.ro/missing", 404, " '404'"],
    ["https://pilonstudio.ro/unknown", 200, ""],
  ]) {
    const body = "<script>unlisted</script>";
    const input = new Response(body, { status, headers: { "Content-Type": "text/html" } });
    const output = hardenResponse(input, new URL(url), manifest);
    assert.equal(output.body, input.body);
    assert.equal(output.headers.get("content-security-policy"), csp.replace(" 'unsafe-inline'", expected));
    assert.equal(await output.text(), body);
    assert.equal(output.status, status);
  }
});

test("HEAD uses the same hashes, 304 keeps the cached policy", () => {
  const url = new URL("https://pilonstudio.ro/");
  const headers = { "Content-Type": "text/html", "Content-Security-Policy": csp };
  const head = hardenResponse(new Response(null, { headers }), url, manifest);
  assert.match(head.headers.get("content-security-policy"), /script-src 'self' 'ro';/);
  const cached = hardenResponse(new Response(null, { status: 304, headers }), url, manifest);
  assert.equal(cached.headers.has("content-security-policy"), false);
});

test("static assets inherit the Next build HSTS setting", () => {
  const template = readFileSync(new URL("../worker/asset-headers.txt", import.meta.url), "utf8");
  assert.doesNotMatch(assetHeaders(template), /Strict-Transport-Security/i);
  const value = "max-age=63072000; includeSubDomains";
  const result = assetHeaders(template, value);
  assert.ok(result.includes("  Strict-Transport-Security: " + value));
  assert.equal(result.match(/strict-transport-security/gi).length, 1);
});

test("dynamic errors and cache misses get a one-use nonce, static hits keep their hashes", () => {
  for (const [status, cache, fresh] of [[404, "MISS", true], [200, "MISS", true], [200, "HIT", false]]) {
    const headers = { "Content-Type": "text/html", "X-Nextjs-Cache": cache, ETag: '"v1"' };
    const input = new Response("html", { status, headers });
    const out = hardenResponse(input, new URL("https://pilonstudio.ro/"), manifest, "unique");
    const policy = out.headers.get("content-security-policy");
    assert.equal(policy.includes("'nonce-unique'"), fresh);
    assert.equal(out.headers.get("cache-control") === "private, no-store", fresh);
    assert.equal(out.headers.has("etag"), !fresh);
    assert.doesNotMatch(policy, /script-src [^;]*unsafe-inline/);
  }
});
