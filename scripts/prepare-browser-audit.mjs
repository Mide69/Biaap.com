import { cp, mkdir } from "node:fs/promises";
await mkdir("dist/qa", { recursive: true });
await cp("node_modules/axe-core/axe.min.js", "dist/qa/axe.min.js");
await cp("tests/browser-audit.html", "dist/qa/index.html");
console.log(
  "Local browser audit ready at /qa/. Rebuilding removes it from the production output.",
);
