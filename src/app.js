const menu = document.querySelector(".menu-toggle");
menu?.addEventListener("click", () => {
  const nav = document.querySelector(".nav nav");
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  menu.textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav nav a").forEach((a) => {
  if (
    a.pathname === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(a.pathname)
  )
    a.classList.add("active");
});
document.querySelector("#service-search")?.addEventListener("input", (e) => {
  let count = 0;
  document.querySelectorAll(".service-card").forEach((c) => {
    c.hidden = !c.textContent
      .toLowerCase()
      .includes(e.target.value.toLowerCase());
    if (!c.hidden) count++;
  });
  document.querySelector("#no-results").hidden = count > 0;
});
const params = new URLSearchParams(location.search);
for (const key of ["service", "type"]) {
  const el = document.getElementById(key);
  if (el && [...el.options].some((o) => o.value === params.get(key)))
    el.value = params.get(key);
}
const enquiryForm = document.querySelector("#enquiry-form");
if (enquiryForm) enquiryForm.noValidate = true;
enquiryForm?.addEventListener("input", (event) =>
  event.target.removeAttribute("aria-invalid"),
);
enquiryForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalid = [...e.target.elements].filter(
    (field) => field.willValidate && !field.validity.valid,
  );
  const summary = document.querySelector("#error-summary");
  if (invalid.length) {
    summary.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "Check your enquiry";
    const list = document.createElement("ul");
    invalid.forEach((field, index) => {
      if (!field.id) field.id = `invalid-field-${index}`;
      field.setAttribute("aria-invalid", "true");
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${field.id}`;
      link.textContent =
        field.type === "checkbox"
          ? "Confirm you understand how this email enquiry works."
          : `${field.labels?.[0]?.textContent.trim() || "This field"}: ${field.validationMessage}`;
      link.addEventListener("click", (event) => {
        event.preventDefault();
        field.focus();
      });
      item.append(link);
      list.append(item);
    });
    summary.append(heading, list);
    summary.hidden = false;
    summary.focus();
    return;
  }
  summary.hidden = true;
  const f = new FormData(e.target);
  const service =
    document.querySelector("#service").selectedOptions[0].textContent;
  const body = `Hello BIAAP,\n\nI would like to enquire about ${service}.\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nTelephone: ${f.get("phone") || "Not provided"}\nPreferred consultation: ${f.get("type")}\n\n${f.get("message")}\n\nPlease contact me to discuss availability and confirm the applicable fees.\n\nKind regards,\n${f.get("name")}`;
  location.href = `mailto:info@biaap.com?subject=${encodeURIComponent("Consultation enquiry: " + service)}&body=${encodeURIComponent(body)}`;
  document.querySelector("#form-status").textContent =
    "Your email application has been requested. Review and send your message there. If it did not open, email info@biaap.com or call 020 8309 8808. Your appointment is not yet confirmed.";
});
document.querySelectorAll(".video-load").forEach((button) => {
  button.addEventListener("click", () => {
    const wrapper = document.createElement("div");
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1`;
    iframe.title = "Lawyer Tokunbo Olagbaiye TV";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    const stop = document.createElement("button");
    stop.type = "button";
    stop.className = "button pale media-stop";
    stop.textContent = "Stop and unload YouTube video";
    stop.addEventListener("click", () => {
      wrapper.replaceWith(button);
      button.focus();
    });
    wrapper.append(iframe, stop);
    button.replaceWith(wrapper);
    stop.focus();
  });
});

// Keep keyboard navigation predictable when the mobile menu is open.
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menu?.getAttribute("aria-expanded") === "true"
  ) {
    menu.click();
    menu.focus();
  }
});
document
  .querySelectorAll(".nav nav a.active")
  .forEach((link) => link.setAttribute("aria-current", "page"));
