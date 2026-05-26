document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navPanel = document.querySelector("[data-nav-panel]");
  const overlay = document.querySelector("[data-overlay]");
  const navLinks = document.querySelectorAll(".navbar__links a, .navbar__cta");
  const year = document.querySelector("[data-current-year]");

  const closeMenu = () => {
    if (!navToggle || !navPanel || !overlay) return;

    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
    navPanel.classList.remove("is-open");
    overlay.hidden = true;
    body.classList.remove("nav-open");
  };

  const openMenu = () => {
    if (!navToggle || !navPanel || !overlay) return;

    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Cerrar menú");
    navPanel.classList.add("is-open");
    overlay.hidden = false;
    body.classList.add("nav-open");
  };

  if (navToggle && navPanel && overlay) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener("click", closeMenu);

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  document.querySelectorAll(".faq-item__button").forEach((button) => {
    button.addEventListener("click", () => {
      const answerId = button.getAttribute("aria-controls");
      const answer = answerId ? document.getElementById(answerId) : null;
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      if (!answer) return;

      button.setAttribute("aria-expanded", String(!isExpanded));
      answer.hidden = isExpanded;
    });
  });

  const form = document.querySelector("#contact-form");
  const formMessage = document.querySelector("[data-form-message]");

  if (form && formMessage) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        formMessage.textContent = "Por favor completa los campos requeridos.";
        return;
      }

      form.reset();
      formMessage.textContent = "Gracias, tu mensaje fue registrado en esta maqueta.";
    });
  }

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});

