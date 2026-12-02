import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
const config = JSON.parse(await readFile("vercel.json", "utf8"));
const headers = config.headers[0].headers;
const root = path.resolve("dist");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".txt": "text/plain",
};
http
  .createServer(async (req, res) => {
    try {
      let p = path.resolve(
        root,
        "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname),
      );
      if (p !== root && !p.startsWith(root + path.sep)) throw Error();
      if ((await stat(p)).isDirectory()) p = path.join(p, "index.html");
      for (const header of headers) res.setHeader(header.key, header.value);
      res.setHeader(
        "Content-Type",
        types[path.extname(p)] || "application/octet-stream",
      );
      res.end(await readFile(p));
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  })
  .listen(4174, "127.0.0.1");
