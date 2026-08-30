import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "dist");
const port = 4173;
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

createServer(async (request, response) => {
  try {
    const urlPath = decodeURIComponent((request.url ?? "/").split("?")[0]);
    const requested = normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
    let file = join(root, requested === "/" || requested === "\\" ? "index.html" : requested);
    if (!(await stat(file)).isFile()) file = join(root, "index.html");
    response.writeHead(200, { "Content-Type": mime[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-cache" });
    response.end(await readFile(file));
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("AEGIS asset not found. Run npm run build first.");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`AEGIS is running at http://127.0.0.1:${port}`);
});
