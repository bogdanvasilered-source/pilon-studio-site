// Match the App Router's internal page names, including the English host rewrite.
export function hardenResponse(response, url, manifest, nonce) {
  const isHtml = response.headers.get("Content-Type")?.toLowerCase().includes("text/html");
  const current = response.headers.get("Content-Security-Policy");
  if (!isHtml && !current && response.status !== 304) return response;

  const headers = new Headers(response.headers);
  if (response.status === 304) {
    // Preserve the cached document's policy, even across a deployment.
    headers.delete("Content-Security-Policy");
  } else {
    let path = url.pathname.replace(/\/$/, "") || "/";
    if (url.hostname === "pilonstudio.com" || url.hostname === "en.localhost") {
      path = path === "/" ? "/en" : "/en" + path;
    }
    if (response.status === 404) path = "/_not-found";
    if (response.status >= 500) path = "/_global-error";
    // A cache miss or a catch-all error can have fresh Next.js scripts. Only
    // Next knows the per-request nonce. Never cache or reuse such a policy.
    const fresh = isHtml && nonce && (response.status >= 400 || headers.get("x-nextjs-cache") === "MISS");
    if (fresh) {
      headers.set("Cache-Control", "private, no-store");
      headers.delete("ETag");
      headers.delete("Last-Modified");
    }
    const hashes = isHtml ? manifest.pages[path] ?? "" : "";
    const extra = fresh ? " 'nonce-" + nonce + "'" : "";
    const policy = (current || manifest.csp).split(";").map((part) => {
      if (!/^\s*script-src\s/.test(part)) return part;
      return part.replace(/\s+'unsafe-inline'/g, "") + (hashes ? " " + hashes : "") + extra;
    }).join(";");
    headers.set("Content-Security-Policy", policy);
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
