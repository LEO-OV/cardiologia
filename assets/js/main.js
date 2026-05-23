document.addEventListener("DOMContentLoaded", () => {
  // --- LÓGICA NAVBAR ---
  const menuBtn = document.getElementById("menu-btn");
  const navBar = document.getElementById("navbar");
  const overlay = document.getElementById("overlay");

  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navBar.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
      console.log(navBar.classList);
      console.log(menuBtn.classList);
      navBar.classList.remove("active");
      menuBtn.classList.remove("active");
      overlay.classList.remove("active");
    }
  });

  const navLinks = document.querySelectorAll(".navbar__nav--item");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navBar.classList.remove("active");
      menuBtn.classList.remove("active");
    });
  });

  // --- LÓGICA CREDENCIALES ---
  const btnCredenciales = document.querySelector("#btn-credenciales");
  const containerCredenciales = document.querySelector("#info-credenciales");
  const closeCredenciales = document.querySelector("#close-credenciales");

  if (btnCredenciales && containerCredenciales) {
    // Abrir
    btnCredenciales.addEventListener("click", (e) => {
      e.preventDefault(); // Evita que el enlace recargue o salte
      containerCredenciales.classList.toggle("active");
    });

    // Cerrar con la X
    if (closeCredenciales) {
      closeCredenciales.addEventListener("click", () => {
        containerCredenciales.classList.remove("active");
      });
    }
  }

  // --- LÓGICA ACORDEÓN FAQ ---
  const accordionItems = document.querySelectorAll(".accordion__item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion__header");

    header.addEventListener("click", () => {
      // Opción: Cerrar los otros items al abrir uno (efecto acordeón estricto)
      const currentlyActive = document.querySelector(".accordion__item.active");
      if (currentlyActive && currentlyActive !== item) {
        currentlyActive.classList.remove("active");
        currentlyActive.querySelector(".accordion__body").style.maxHeight =
          null;
      }

      // Toggle del item actual
      item.classList.toggle("active");

      const body = item.querySelector(".accordion__body");
      if (item.classList.contains("active")) {
        body.style.maxHeight = body.scrollHeight + "px"; // Altura dinámica
      } else {
        body.style.maxHeight = null;
      }
    });
  });
});
