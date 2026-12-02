import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "src");
const out = path.join(root, "dist");
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of [
  "assets",
  "style.css",
  "app.js",
  "payments.js",
  "theme.js",
  "comparison.js",
])
  await cp(path.join(src, file), path.join(out, file), { recursive: true });
const header = await readFile(path.join(src, "header.html"), "utf8");
const footer = await readFile(path.join(src, "footer.html"), "utf8");
const routes = [];
async function buildPages(directory, relative = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory())
      await buildPages(
        path.join(directory, entry.name),
        path.join(relative, entry.name),
      );
    if (entry.name !== "index.html") continue;
    const body = await readFile(path.join(directory, entry.name), "utf8");
    const meta = JSON.parse(
      await readFile(path.join(directory, "meta.json"), "utf8"),
    );
    const route =
      "/" + (relative ? relative.split(path.sep).join("/") + "/" : "");
    routes.push(route);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(meta.title)}</title><meta name="description" content="${escape(meta.description)}"><meta name="theme-color" content="#132b49"><link rel="icon" type="image/png" href="/assets/favicon.png"><link rel="apple-touch-icon" href="/assets/favicon.png"><script src="/theme.js"></script><link rel="stylesheet" href="/style.css"><script src="/app.js" defer></script>${route === "/design-comparison/" ? '<meta name="robots" content="noindex, follow"><script src="/comparison.js" defer></script>' : ""}${route === "/pay-online/" ? '<script src="/payments.js" defer></script>' : ""}</head><body><a class="skip" href="#main">Skip to content</a>${header.replace(/<a class="skip"[^>]*>.*?<\/a>/, "")}<main id="main" tabindex="-1">${body}</main>${footer}</body></html>`;
    await mkdir(path.join(out, relative), { recursive: true });
    await writeFile(path.join(out, relative, "index.html"), html);
  }
}
await buildPages(path.join(src, "pages"));
await writeFile(
  path.join(out, "404.html"),
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page not found | BIAAP</title><script src="/theme.js"></script><link rel="stylesheet" href="/style.css"><main class="section wrap"><h1>Let’s get you back on track.</h1><p>This page could not be found.</p><a class="button" href="/">Return to BIAAP</a></main></html>',
);
await writeFile(path.join(out, "robots.txt"), "User-agent: *\nAllow: /\n");
console.log(`Built ${routes.length} pages and local assets.`);
