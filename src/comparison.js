const deviceButtons = [...document.querySelectorAll("[data-device]")];
const panels = [...document.querySelectorAll(".comparison-frame")];
let device = "desktop";
function sizePreviews() {
  const targetWidth = device === "mobile" ? 375 : 1366;
  const targetHeight = device === "mobile" ? 950 : 1600;
  for (const panel of panels) {
    const frame = panel.querySelector("iframe");
    const available =
      panel.parentElement.clientWidth -
      parseFloat(getComputedStyle(panel.parentElement).paddingLeft) -
      parseFloat(getComputedStyle(panel.parentElement).paddingRight);
    const scale = Math.min(1, available / targetWidth);
    panel.style.width = `${targetWidth * scale}px`;
    panel.style.height = `${targetHeight * scale}px`;
    frame.width = targetWidth;
    frame.height = targetHeight;
    frame.style.width = `${targetWidth}px`;
    frame.style.height = `${targetHeight}px`;
    frame.style.transform = `scale(${scale})`;
  }
}
for (const button of deviceButtons)
  button.addEventListener("click", () => {
    device = button.dataset.device;
    deviceButtons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    document.querySelector("#comparison-status").textContent =
      `${device === "mobile" ? "Mobile" : "Desktop"} previews · use the full-version links to explore.`;
    sizePreviews();
  });
new ResizeObserver(sizePreviews).observe(
  document.querySelector(".comparison-columns"),
);
sizePreviews();
