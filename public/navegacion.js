document.addEventListener("DOMContentLoaded", () => {
  const botonMenu = document.querySelector("[data-menu-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  if (!botonMenu || !navMenu) return;

  botonMenu.addEventListener("click", () => {
    const abierto = navMenu.classList.toggle("is-open");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });
});