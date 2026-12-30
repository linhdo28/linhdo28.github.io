// Serves out/ under PAGES_BASE_PATH, the way GitHub Pages does.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const base = process.env.PAGES_BASE_PATH ?? "";
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
};

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  if (pathname.startsWith(`${base}/`)) {
    let file = join("out", normalize(pathname.slice(base.length)));
    if (file.endsWith("/")) file += "index.html";
    try {
      const body = await readFile(file);
      response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
      return response.end(body);
    } catch {}
  }
  response.writeHead(404, { "content-type": types[".html"] });
  response.end(await readFile("out/404.html"));
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
