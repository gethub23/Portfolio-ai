(() => {
  "use strict";

  // The side list chooses which project the window shows.
  const buttons = [...document.querySelectorAll(".side button")];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const other of buttons) {
        other.setAttribute("aria-pressed", String(other === button));
        document.getElementById(other.getAttribute("aria-controls")).hidden = other !== button;
      }
    });
  }

  // A click or a key ends the splash early.
  const start = () => document.documentElement.classList.remove("intro");
  addEventListener("pointerdown", start, { once: true });
  addEventListener("keydown", start, { once: true });

  // Sections below the screen rise into place when they are reached.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const parts = ".block > h2, .story, .grid > li, .private, .tiles > li, .kinds > div, .jobs > li, .background, .figures > div, .steps > li, .solutions > details, .panel";
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      target.classList.remove("waiting");
      const place = [...target.parentElement.children].indexOf(target) % 4;
      target.animate(
        { opacity: [0, 1], translate: ["0 1.75rem", "0 0"] },
        { duration: 800, delay: place * 70, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
      );
    }
  }, { rootMargin: "0px 0px -8%" });
  for (const part of document.querySelectorAll(parts)) {
    if (part.getBoundingClientRect().top < innerHeight) continue;
    part.classList.add("waiting");
    seen.observe(part);
  }
})();
