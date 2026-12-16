import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";
import { assetHeaders, scriptHashes } from "./security.mjs";

// OpenNext calls npm run build before copying public/ into its asset bundle.
const routes = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
const all = routes.headers.find(({ source }) => source === "/(.*)");
const header = (name) => all.headers.find(({ key }) => key.toLowerCase() === name)?.value;
const csp = header("content-security-policy");
if (!csp?.includes("script-src ")) throw new Error("Missing Next.js script policy");

const pages = {};
const root = ".next/server/app";
for (const file of readdirSync(root, { recursive: true }).sort()) {
  if (!file.endsWith(".html")) continue;
  const route = file === "index.html" ? "/" : "/" + file.slice(0, -5).split(sep).join("/");
  pages[route] = scriptHashes(readFileSync(join(root, file), "utf8"));
  if (!pages[route]) throw new Error("No inline scripts found for " + route);
}
for (const route of ["/", "/contact", "/en", "/en/contact", "/_not-found"]) {
  if (!pages[route]) throw new Error("Missing prerendered route " + route);
}
writeFileSync(".next/pilon-security.json", JSON.stringify({ csp, pages }));
const template = readFileSync("worker/asset-headers.txt", "utf8");
writeFileSync("public/_headers", assetHeaders(template, header("strict-transport-security")));
console.log("Prepared CSP hashes for " + Object.keys(pages).length + " static pages.");
