/* ============================================================= */
/* Mobile menu open / close                                      */
/* ============================================================= */
(function () {
  "use strict";

  const menu = document.querySelector("[data-menu]");
  if (!menu) return;

  const openButtons = document.querySelectorAll("[data-menu-open]");
  const closeButtons = menu.querySelectorAll("[data-menu-close]");
  const links = menu.querySelectorAll("a");

  function openMenu() {
    menu.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function closeMenu() {
    menu.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  openButtons.forEach((btn) => btn.addEventListener("click", openMenu));
  closeButtons.forEach((btn) => btn.addEventListener("click", closeMenu));
  // Tapping any link navigates and closes the menu
  links.forEach((link) => link.addEventListener("click", closeMenu));

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
  });

  // Auto-close when the viewport grows to tablet (inline nav takes over)
  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches) closeMenu();
  });
})();
