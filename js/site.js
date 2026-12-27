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
})();
