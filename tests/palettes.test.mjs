import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
function luminance(hex) {
  const rgb = hex
    .replace("#", "")
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function contrast(a, b) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
test("navy palette key text combinations meet WCAG AA contrast", () => {
  for (const [fg, bg] of [
    ["#132b49", "#ffffff"],
    ["#536174", "#f5f7fa"],
    ["#132b49", "#c8aa73"],
    ["#c2cedc", "#0c2039"],
    ["#dcc38f", "#132b49"],
    ["#6e572b", "#f5f7fa"],
  ])
    assert.ok(contrast(fg, bg) >= 4.5, `${fg} on ${bg}`);
});
test("original green palette remains available without cookies or browser storage", () => {
  const css = readFileSync(
    new URL("../src/style.css", import.meta.url),
    "utf8",
  );
  const js = readFileSync(new URL("../src/theme.js", import.meta.url), "utf8");
  assert.match(css, /#102f2c/);
  assert.match(css, /#132b49/);
  assert.match(js, /paletteQuery === "green"/);
  assert.doesNotMatch(js, /localStorage|sessionStorage|document\.cookie/);
});
test("comparison uses two isolated, non-interactive visual previews with full-version links", () => {
  const html = readFileSync(
    new URL("../dist/design-comparison/index.html", import.meta.url),
    "utf8",
  );
  assert.match(html, /palette=green/);
  assert.match(html, /palette=navy/);
  assert.equal((html.match(/<iframe/g) || []).length, 2);
  assert.equal((html.match(/inert/g) || []).length, 2);
  assert.match(html, /noindex, follow/);
});
