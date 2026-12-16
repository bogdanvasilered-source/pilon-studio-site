// Wraps the OpenNext worker for one job: byte ranges on the clips. Cloudflare's static assets
// answer a Range request with the whole file, and Safari (iPhone, iPad, Mac) refuses to play
// video from a server that does not answer 206. wrangler.jsonc sends only /work/clips/*.mp4 here
// first; everything else goes the usual way.
import nextWorker from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

const CLIP = /^\/work\/clips\/[\w-]+\.mp4$/;

async function serveClip(request, env) {
  const asset = await env.ASSETS.fetch(new Request(request.url, { method: "GET" }));
  if (!asset.ok) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.delete("Content-Encoding");
  headers.delete("ETag");

  const body = await asset.arrayBuffer();
  const size = body.byteLength;
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");

  if (!range || (range[1] === "" && range[2] === "")) {
    headers.set("Content-Length", String(size));
    return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
  }

  // "bytes=-500" means the last 500 bytes.
  const start = range[1] === "" ? Math.max(0, size - Number(range[2])) : Number(range[1]);
  const end = range[1] === "" || range[2] === "" ? size - 1 : Math.min(Number(range[2]), size - 1);
  if (start >= size || start > end) {
    headers.set("Content-Range", `bytes */${size}`);
    headers.delete("Content-Length");
    return new Response(null, { status: 416, headers });
  }

  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(request.method === "HEAD" ? null : body.slice(start, end + 1), { status: 206, headers });
}

// CSP without 'unsafe-inline' for scripts. The App Router writes its page data in small inline
// <script> elements, and a static page cannot carry a per-request nonce. So the worker lists
// each inline script of the page by its SHA-256 hash, and the browser runs only those.
// What this blocks: inline event handlers (onerror=, onclick=) and javascript: URLs, which no
// hash can allow. The pages never put visitor input into a <script> element (React escapes
// text; JSON-LD escapes "<"), which is the one thing hashes computed here would also cover.
const SCRIPT = /<script(\s[^>]*)?>([\s\S]*?)<\/script[^>]*>/gi; // browsers also end a script at "</script >"
const JS_TYPE = /^\s*(text\/javascript|application\/javascript|module)?\s*$/i;

async function inlineScriptHashes(html) {
  const sources = new Set();
  for (const [, attrs = "", body] of html.matchAll(SCRIPT)) {
    if (/\ssrc\s*=/i.test(attrs)) continue;
    const type = /\stype\s*=\s*["']?([^"'\s>]*)/i.exec(attrs)?.[1] ?? "";
    if (!JS_TYPE.test(type)) continue; // JSON-LD and other data blocks never run
    sources.add(body);
  }
  const hashes = [];
  for (const body of sources) {
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body)));
    let bin = "";
    for (const b of digest) bin += String.fromCharCode(b);
    hashes.push(`'sha256-${btoa(bin)}'`);
  }
  return hashes;
}

// next.config.ts writes the policy with 'unsafe-inline' (so `next dev` and `next start` keep
// working); here, in production, it is replaced by the hashes of the page's own scripts.
function withoutUnsafeInline(csp, hashes) {
  return csp.replace(/(^|;\s*)script-src([^;]*)/, (_, lead, sources) => {
    const kept = sources.replace(/\s'unsafe-inline'/g, "");
    return `${lead}script-src${kept}${hashes.length ? " " + hashes.join(" ") : ""}`;
  });
}

async function hardenCsp(response) {
  const csp = response.headers.get("Content-Security-Policy");
  if (!csp || !csp.includes("'unsafe-inline'")) return response;
  const headers = new Headers(response.headers);
  const isHtml = (headers.get("Content-Type") ?? "").includes("text/html");
  // A 304 carries no body to hash. Browsers copy a 304's headers onto the cached page, so a CSP
  // here (without hashes) would block every inline script of a page a visitor comes back to.
  // The fetch handler strips conditional headers, so this is only a safety net.
  if (response.status === 304) {
    headers.delete("Content-Security-Policy");
    return new Response(null, { status: 304, statusText: response.statusText, headers });
  }
  if (!isHtml || !response.body) {
    headers.set("Content-Security-Policy", withoutUnsafeInline(csp, []));
    // A HEAD answer for a page: no validators either, like the full page (see below).
    if (isHtml) {
      headers.delete("ETag");
      headers.delete("Last-Modified");
    }
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
  const html = await response.text();
  headers.set("Content-Security-Policy", withoutUnsafeInline(csp, await inlineScriptHashes(html)));
  headers.delete("Content-Length");
  // Without a validator, browsers do not send conditional requests for the page, so every visit
  // gets a full answer whose CSP lists the hashes of that very page.
  headers.delete("ETag");
  headers.delete("Last-Modified");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}

// Pages are always fetched in full, so the worker always has a body to hash (see the 304 note).
function unconditional(request) {
  if (!request.headers.has("If-None-Match") && !request.headers.has("If-Modified-Since")) return request;
  const headers = new Headers(request.headers);
  headers.delete("If-None-Match");
  headers.delete("If-Modified-Since");
  return new Request(request, { headers });
}

const worker = {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (CLIP.test(pathname) && (request.method === "GET" || request.method === "HEAD")) {
      return serveClip(request, env);
    }
    return hardenCsp(await nextWorker.fetch(unconditional(request), env, ctx));
  },
};

export default worker;
