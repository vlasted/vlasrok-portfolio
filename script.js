// Basic UI helpers (mobile nav, sticky header, year, toTop, copy email)
(function () {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const header = document.querySelector(".header");
  const toTop = document.getElementById("toTop");
  const year = document.getElementById("year");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  if (year) year.textContent = String(new Date().getFullYear());

  // Mobile nav
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close menu on link click
    navMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll effects
  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;

    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // To top
  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Copy email (replace with your real email in HTML)
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "leninfonseca818@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copiado ✓";
        setTimeout(() => (copyEmailBtn.textContent = "Copiar email"), 1400);
      } catch {
        // fallback
        prompt("Copia este email:", email);
      }
    });
  }
})();