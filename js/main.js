"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const ctaBtn = document.querySelector(".hero__btn");
  const heroVisual = document.querySelector(".hero__visual-img");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* Menu toggle */
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const isActive = menuBtn.classList.toggle("is-active");

      menuBtn.setAttribute("aria-expanded", String(isActive));
      menuBtn.setAttribute(
        "aria-label",
        isActive ? "Close menu" : "Open menu"
      );
    });
  }

  /* Button magnetic hover effect */
  if (ctaBtn && !prefersReducedMotion) {
    ctaBtn.addEventListener("mousemove", (event) => {
      const rect = ctaBtn.getBoundingClientRect();

      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      ctaBtn.style.transform = `
        translateY(-5px)
        scale(1.025)
        rotateX(${-y / 18}deg)
        rotateY(${x / 18}deg)
      `;
    });

    ctaBtn.addEventListener("mouseleave", () => {
      ctaBtn.style.transform = "";
    });
  }

  /* Image subtle movement, no background change */
  if (heroVisual && !prefersReducedMotion) {
    window.addEventListener("mousemove", (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 10;

      heroVisual.style.transform = `translate(${x}px, ${y}px)`;
    });

    window.addEventListener("mouseleave", () => {
      heroVisual.style.transform = "";
    });
  }

  /* Reveal elements on load */
  const revealItems = document.querySelectorAll(
    ".brand, .menu-btn, .hero__text h1, .hero__text p, .hero__btn, .hero__visual"
  );

  revealItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.08}s`;
    item.classList.add("is-revealed");
  });
});