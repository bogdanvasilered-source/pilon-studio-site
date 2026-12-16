import { createHash } from "node:crypto";
import { parse } from "parse5";

// Read trusted prerender output only. The HTML parser handles script raw text,
// character encoding, comments and quoted attributes the same way a browser does.
export function scriptHashes(html) {
  const hashes = new Set();
  function visit(node) {
    if (node.tagName === "script") {
      const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
      if ("src" in attrs || !/^(?:text\/javascript|application\/javascript|module)?$/i.test(attrs.type?.trim() ?? "")) return;
      const body = node.childNodes.map((child) => child.value).join("");
      if (body) hashes.add("'sha256-" + createHash("sha256").update(body).digest("base64") + "'");
    }
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(parse(html));
  return [...hashes].join(" ");
}

export function assetHeaders(template, hsts) {
  // The final rule in the template is the catch-all for every static file.
  const source = template.trimEnd();
  const lastRule = source.split(/\r?\n/).filter((line) => line.startsWith("/")).at(-1);
  if (lastRule !== "/*" || /strict-transport-security:/i.test(source)) {
    throw new Error("Unexpected static header template");
  }
  return source + (hsts ? "\n  Strict-Transport-Security: " + hsts : "") + "\n";
}
