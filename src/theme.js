// The original palette is kept as a URL-based review option. No cookies or storage.
const paletteQuery = new URLSearchParams(window.location.search).get("palette");
const paletteName = paletteQuery === "green" ? "green" : "navy";
document.documentElement.dataset.palette = paletteName;
const themeMeta = document.querySelector('meta[name="theme-color"]');
if (themeMeta)
  themeMeta.content = paletteName === "green" ? "#102f2c" : "#132b49";
if (paletteQuery === "green" || paletteQuery === "navy") {
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex, follow";
  document.head.append(robots);
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("a[href]").forEach((link) => {
      if (link.getAttribute("href").startsWith("#")) return;
      const url = new URL(link.href);
      if (
        url.origin === location.origin &&
        url.pathname !== "/design-comparison/"
      ) {
        url.searchParams.set("palette", paletteName);
        link.href = url.href;
      }
    });
  });
}
