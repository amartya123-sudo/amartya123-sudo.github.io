/* Scroll-reveal for sections and nav active state */
(function () {
  const revealTargets = document.querySelectorAll(
    ".section-body, .tl-item, .pub-card, .award-card, .skill-card, .contact-card, .cert-list li"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();

/* Dot-rail active state + back-to-top visibility */
(function () {
  const dotLinks = document.querySelectorAll(".dot-link");
  const backToTop = document.querySelector(".back-to-top");
  if (!dotLinks.length && !backToTop) return;

  const sections = Array.from(dotLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActive(id) {
    dotLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => backToTop.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6),
      { passive: true }
    );
  }
})();
