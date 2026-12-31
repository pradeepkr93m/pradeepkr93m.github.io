// Serves the built site locally the way GitHub Pages does, including gzip and 404.html.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve("out");
const port = Number(process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".pdf": "application/pdf",
};

createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (path.endsWith("/")) path += "index.html";
  const file = join(root, path);
  let status = 200;
  let type = TYPES[extname(file)] ?? "application/octet-stream";
  let body = file.startsWith(root) ? await readFile(file).catch(() => null) : null;
  if (!body) {
    status = 404;
    type = TYPES[".html"];
    body = await readFile(join(root, "404.html"));
  }
  const headers = { "Content-Type": type, "Cache-Control": "max-age=600" };
  if (/text|json|xml|javascript/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
    body = gzipSync(body);
    headers["Content-Encoding"] = "gzip";
  }
  res.writeHead(status, headers).end(body);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
