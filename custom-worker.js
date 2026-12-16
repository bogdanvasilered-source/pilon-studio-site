import nextWorker from "./.open-next/worker.js";
import manifest from "./.next/pilon-security.json";
import { serveClip } from "./worker/clips.mjs";
import { hardenResponse } from "./worker/policy.mjs";

export * from "./.open-next/worker.js";

const CLIP = /^\/work\/clips\/[\w-]+\.mp4$/;

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (CLIP.test(url.pathname) && (request.method === "GET" || request.method === "HEAD")) {
      return serveClip(request, env);
    }
    // Next reads this internal request header only when rendering fresh HTML
    // (e.g. catch-all 404 pages). A cache hit already has build-time hashes.
    const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
    const forwarded = new Request(request);
    forwarded.headers.set("Content-Security-Policy", "script-src 'nonce-" + nonce + "'");
    const response = await nextWorker.fetch(forwarded, env, ctx);
    return hardenResponse(response, url, manifest, nonce);
  },
};

export default worker;
