import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "../dist");
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}
test("ordinary pages contain no third-party embeds, font loads or image requests", () => {
  for (const p of files(root).filter((p) => p.endsWith("index.html"))) {
    const html = readFileSync(p, "utf8");
    assert.doesNotMatch(html, /<(?:img|script|iframe)[^>]+src="https?:/i, p);
  }
});
test("every page exposes company identity and the accessibility, privacy and complaints routes", () => {
  for (const p of files(root).filter((p) => p.endsWith("index.html"))) {
    const html = readFileSync(p, "utf8");
    for (const text of [
      "07083914",
      "Registered in England and Wales",
      "/accessibility/",
      "/privacy/",
      "/cookies/",
      "/complaints/",
      "/legal/",
    ])
      assert.ok(html.replace(/\s+/g, " ").includes(text), p + ": " + text);
  }
});
test("draft policies are explicitly identified and contain no invented registration", () => {
  for (const slug of ["privacy", "complaints"]) {
    const html = readFileSync(path.join(root, slug, "index.html"), "utf8");
    assert.match(html, /Draft — awaiting client approval/);
    assert.doesNotMatch(
      html,
      /authorised and regulated by the Solicitors Regulation Authority/,
    );
  }
});
test("enquiry forms do not submit personal information in GET query strings", () => {
  for (const slug of ["contact", "consultation"]) {
    const html = readFileSync(path.join(root, slug, "index.html"), "utf8");
    assert.match(html, /method="post"/);
    assert.match(html, /id="error-summary"/);
    assert.match(html, /\/privacy\//);
    assert.match(html, /<noscript\s*>/);
  }
});
test("security headers include content restrictions, HTTPS, MIME and framing protections", () => {
  const headers = JSON.parse(
    readFileSync(new URL("../vercel.json", import.meta.url), "utf8"),
  ).headers[0].headers;
  for (const key of [
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
  ])
    assert.ok(headers.some((h) => h.key === key));
  const csp = headers.find((h) => h.key === "Content-Security-Policy").value;
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'self'/);
  assert.doesNotMatch(csp, /unsafe-eval/);
});
