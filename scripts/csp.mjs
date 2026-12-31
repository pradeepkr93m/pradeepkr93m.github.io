// After `next build`: gives every page a strict Content-Security-Policy.
// GitHub Pages cannot send headers, so the policy goes in a <meta> tag, with a hash for each inline script.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "../content/site.ts";

const endpoint = site.contact.formEndpoint ? ` ${new URL(site.contact.formEndpoint).origin}` : "";
const files = (await readdir("out", { recursive: true })).filter((f) => f.endsWith(".html"));

for (const file of files) {
  const path = join("out", file);
  const html = await readFile(path, "utf8");
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attrs) || /ld\+json/.test(attrs) || !code) continue;
    hashes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self'${endpoint}`,
    "base-uri 'self'",
    "form-action 'none'",
    "object-src 'none'",
  ].join("; ");
  if (!html.includes("<head>")) throw new Error(`No <head> in ${file}`);
  await writeFile(path, html.replace("<head>", `<head><meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
}
console.log(`Added a Content-Security-Policy to ${files.length} pages`);
