const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

document.documentElement.classList.add("motion-ready");

if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) return;
    if (nav.contains(event.target) || menuButton.contains(event.target)) return;
    closeMenu();
  });
}

const visitForm = document.querySelector(".visit-form");

if (visitForm) {
  visitForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = visitForm.querySelector(".form-note");
    const button = visitForm.querySelector("button");
    visitForm.classList.add("is-sent");
    if (button) {
      button.textContent = "Request Held";
      button.disabled = true;
      window.setTimeout(() => {
        button.textContent = "Request Reservation";
        button.disabled = false;
      }, 2200);
    }
    if (note) {
      note.textContent = "Your morning request is held. We will return with the quietest available dawn.";
    }
  });
}

const revealTargets = [
  ...document.querySelectorAll(
    ".calm-statement, .calm-pair > div, .essence-copy, .page-hero, .garden-grid article, .balance-timeline article, .visit-panel"
  ),
];

const imageTargets = [
  ...document.querySelectorAll(
    ".calm-pair figure, .essence-image, .garden-mosaic figure, .visit-feature figure, .visit-image, .balance-gallery img"
  ),
];

revealTargets.forEach((element) => element.classList.add("reveal"));
imageTargets.forEach((element) => element.classList.add("image-reveal"));

revealTargets.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 45, 135)}ms`;
});

imageTargets.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 55, 165)}ms`;
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion) {
  [...revealTargets, ...imageTargets].forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  [...revealTargets, ...imageTargets].forEach((element) => observer.observe(element));
}
