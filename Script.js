// FORMA WEBS — site interactions

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      navMenu.classList.toggle("active", !isOpen);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Show or hide package pricing
  const packagesToggle = document.getElementById("packages-toggle");
  const packageList = document.getElementById("package-list");

  if (packagesToggle && packageList) {
    packagesToggle.addEventListener("click", () => {
      const willShow = packageList.hidden;
      packageList.hidden = !willShow;
      packagesToggle.setAttribute("aria-expanded", String(willShow));
      packagesToggle.textContent = willShow
        ? "Hide Packages ↑"
        : "View Packages & Pricing ↓";
    });
  }

  // Automatically update the copyright year
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
