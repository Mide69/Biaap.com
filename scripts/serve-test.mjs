import https from "node:https";
import { execFileSync } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import os from "node:os";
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
// An ephemeral certificate is used only by the loopback test server.
// HTTPS keeps CSP upgrade behaviour identical across Chromium, Firefox and WebKit.
const certDir = await mkdtemp(path.join(os.tmpdir(), "biaap-test-tls-"));
const keyPath = path.join(certDir, "key.pem"),
  certPath = path.join(certDir, "cert.pem");
execFileSync(
  "openssl",
  [
    "req",
    "-x509",
    "-newkey",
    "rsa:2048",
    "-nodes",
    "-keyout",
    keyPath,
    "-out",
    certPath,
    "-subj",
    "/CN=localhost",
    "-days",
    "1",
  ],
  { stdio: "ignore" },
);
https
  .createServer(
    { key: await readFile(keyPath), cert: await readFile(certPath) },
    async (req, res) => {
      try {
        let p = path.resolve(
          root,
          "." +
            decodeURIComponent(new URL(req.url, "https://localhost").pathname),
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
    },
  )
  .listen(4174, "127.0.0.1");
