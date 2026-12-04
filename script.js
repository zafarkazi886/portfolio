(() => {
  document.documentElement.classList.remove("no-js");
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");
  const bands = [...document.querySelectorAll(".band")];
  const navLinks = [...links.querySelectorAll('a[href^="#"]:not(.btn)')];

  // Recolour the nav to match the section under it and highlight the current section's link.
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    const probe = nav.offsetHeight / 2;
    let current = bands[0];
    for (const band of bands) {
      if (band.getBoundingClientRect().top <= probe) current = band;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = bands[bands.length - 1];
    nav.dataset.theme = current.dataset.theme || "light";
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${current.dataset.nav || current.id}`));
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    links.classList.toggle("is-open", !open);
  });

  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    }
  });

  // Project pages don't exist yet; stop placeholder links from jumping to the top.
  document.querySelectorAll("[data-placeholder]").forEach((el) =>
    el.addEventListener("click", (e) => e.preventDefault())
  );

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
