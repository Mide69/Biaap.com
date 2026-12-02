import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "../dist");
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}
const pages = walk(root).filter((p) => p.endsWith("index.html"));
test("all 26 pages include accessible page structure and original branding", () => {
  assert.equal(pages.length, 26);
  for (const p of pages) {
    const s = readFileSync(p, "utf8");
    assert.match(s, /<html lang="en">/);
    assert.equal((s.match(/<h1[\s>]/g) || []).length, 1, p);
    assert.match(s, /id="main"/);
    assert.match(s, /Skip to content/);
    assert.match(s, /\/assets\/favicon.png/);
    assert.match(s, /logo-light.png/);
    assert.doesNotMatch(s, /brandmark/);
  }
});
test("all internal page and asset links resolve", () => {
  for (const p of pages) {
    const s = readFileSync(p, "utf8");
    for (const m of s.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
      assert.ok(existsSync(path.join(root, m[1])), `${p}: ${m[1]}`);
    }
  }
});
test("verified contact details and WhatsApp SVG are present throughout", () => {
  for (const p of pages) {
    const s = readFileSync(p, "utf8");
    assert.match(s, /tel:\+442083098808/);
    assert.match(s, /https:\/\/wa.me\/447908628240/);
    assert.match(s, /mailto:info@biaap.com/);
    assert.match(s, /aria-label="Contact BIAAP on WhatsApp"/);
    assert.match(s, /<svg[^>]+aria-hidden="true"/);
  }
});
test("fonts are local and responsive, reduced motion and focus styles are included", () => {
  const css = readFileSync(path.join(root, "style.css"), "utf8");
  assert.doesNotMatch(css, /fonts.googleapis.com/);
  assert.match(css, /@font-face/);
  assert.match(css, /Open Sans/);
  assert.match(css, /Playfair Display/);
  assert.match(css, /courthouse.webp/);
  assert.doesNotMatch(css, /DM Sans|Libre Caslon Display/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /focus-visible/);
  assert.match(css, /1050px/);
  assert.match(css, /360px/);
  for (const m of css.matchAll(/url\(["']?(\/assets\/[^)'"\s]+)/g))
    assert.ok(existsSync(path.join(root, m[1])));
});
test("payment form uses bounded GBP inputs and loads checkout on explicit request only", () => {
  const p = readFileSync(path.join(root, "pay-online/index.html"), "utf8");
  assert.match(p, /min="0.01"/);
  assert.match(p, /step="0.01"/);
  assert.match(p, /id="payment-purpose"/);
  assert.match(p, /id="payment-invoice"/);
  assert.doesNotMatch(p, /<script[^>]+src="https:\/\/www.paypal.com/);
  assert.match(p, /role="status"/);
});
