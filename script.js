(() => {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open");
  }));
  const reveal = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add("visible"));
  if (window.SITE_CONFIG) {
    const email = window.SITE_CONFIG.email;
    const link = document.getElementById("email-link");
    if (link && email) { link.href = `mailto:${email}`; link.textContent = "Email me ↗"; }
    document.querySelectorAll("[data-social]").forEach(el => {
      const value = window.SITE_CONFIG[el.dataset.social];
      if (value) { el.href = value; el.hidden = false; }
    });
  }
})();