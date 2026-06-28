/* ============================================================= */
/* Modal (call-back form) open / close                           */
/* ============================================================= */
(function () {
  "use strict";

  const backdrop = document.querySelector("[data-modal]");
  if (!backdrop) return;

  const openButtons = document.querySelectorAll("[data-modal-open]");
  const closeButtons = backdrop.querySelectorAll("[data-modal-close]");
  const form = backdrop.querySelector("form");

  function openModal() {
    backdrop.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function closeModal() {
    backdrop.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  openButtons.forEach((btn) => btn.addEventListener("click", openModal));
  closeButtons.forEach((btn) => btn.addEventListener("click", closeModal));

  // Click on the dimmed area (but not the dialog) closes the modal
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeModal();
  });

  // Demo submit handler — replace with a real request to your backend
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      console.log("Form submitted:", data);
      form.reset();
      closeModal();
      alert("Thank you! We will call you back soon.");
    });
  }
})();
