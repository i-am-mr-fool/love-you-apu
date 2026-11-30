(() => {
  // Scroll-linked background logo: zoom in as the page scrolls down,
  // and zoom back out naturally as the visitor scrolls up.
  const watermark = document.querySelector(".brand-watermark");
  if (watermark && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let scrollFrame = 0;
    const updateWatermarkZoom = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const scale = 1 + progress * 0.48;
      watermark.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(3)})`;
      scrollFrame = 0;
    };
    const requestWatermarkUpdate = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateWatermarkZoom);
    };
    window.addEventListener("scroll", requestWatermarkUpdate, { passive: true });
    window.addEventListener("resize", requestWatermarkUpdate);
    updateWatermarkZoom();
  }

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  const closeMenu = () => {
    nav?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  };

  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

  document.addEventListener("click", event => {
    if (!document.body.classList.contains("menu-open")) return;
    if (nav?.contains(event.target) || toggle?.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // Reveal elements whenever they enter the viewport, in either scroll direction.
  // Do not unobserve after the first reveal: this lets the animation replay on scroll-up.
  const reveal = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        } else {
          entry.target.classList.remove("visible");
        }
      });
    }, {
      threshold: 0.06,
      rootMargin: "0px 0px -6% 0px"
    });

    reveal.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers: keep content visible rather than hidden.
    reveal.forEach(el => el.classList.add("visible"));
  }

  if (window.SITE_CONFIG) {
    const email = window.SITE_CONFIG.email;
    const link = document.getElementById("email-link");
    if (link && email) {
      link.href = `mailto:${email}`;
      link.textContent = "Email me ↗";
    }
    document.querySelectorAll("[data-social]").forEach(el => {
      const value = window.SITE_CONFIG[el.dataset.social];
      if (value) {
        el.href = value;
        el.hidden = false;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        const socialBlock = document.getElementById("contact-social-block");
        if (socialBlock) socialBlock.hidden = false;
      }
    });

    const contactEmailLink = document.getElementById("contact-email-link");
    const setupNote = document.getElementById("contact-setup-note");
    if (contactEmailLink && email) {
      contactEmailLink.href = `mailto:${email}`;
      contactEmailLink.textContent = email;
      if (setupNote) setupNote.hidden = true;
    }
  }

  // Contact form: prepares a pre-filled email; it does not send or store data.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const status = document.getElementById("contact-status");
      const recipient = window.SITE_CONFIG?.email?.trim();
      if (!recipient) {
        status.textContent = "The site owner has not configured a contact email yet. Please try again later.";
        status.classList.add("is-error");
        return;
      }
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const subject = `Portfolio enquiry — ${data.get("project")}`;
      const body = [
        `Name: ${data.get("name")}`,
        `Reply email: ${data.get("email")}`,
        `Project type: ${data.get("project")}`,
        "",
        "Project details:",
        data.get("message")
      ].join("\n");
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = "Opening your email app with the enquiry prepared. Please review it and press Send there.";
      status.classList.remove("is-error");
      window.location.href = mailto;
    });
  }

  // Animated, page-specific browser-tab favicon. No extra assets required.
  function installAnimatedFavicon() {
    const path = location.pathname.toLowerCase();
    let page = "home";
    if (path.endsWith("/projects.html") || path.endsWith("/project.html")) page = "work";
    else if (path.endsWith("/info.html")) page = "about";
    else if (path.endsWith("/contact.html")) page = "contact";

    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let link = document.querySelector('link[rel~="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/png";

    const draw = (time) => {
      const pulse = 0.5 + 0.5 * Math.sin(time / 1000 * 2.4);
      ctx.clearRect(0, 0, 64, 64);
      ctx.fillStyle = "#050914";
      ctx.beginPath(); ctx.roundRect(3, 3, 58, 58, 13); ctx.fill();
      ctx.strokeStyle = "rgba(141,242,56,.48)"; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.save();
      ctx.translate(32, 31);
      ctx.strokeStyle = "#f4f6f8"; ctx.fillStyle = "#f4f6f8";
      ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";

      if (page === "home") {
        ctx.beginPath();
        ctx.moveTo(-19,-2); ctx.lineTo(0,-19); ctx.lineTo(19,-2);
        ctx.moveTo(-14,-5); ctx.lineTo(-14,17); ctx.lineTo(14,17); ctx.lineTo(14,-5);
        ctx.stroke();
        ctx.strokeStyle = "#8df238"; ctx.lineWidth = 3; ctx.strokeRect(-3,5,7,12);
      } else if (page === "work") {
        ctx.beginPath(); ctx.roundRect(-20,-5,40,24,3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-20,-8); ctx.lineTo(18,-19); ctx.lineTo(21,-10); ctx.lineTo(-17,1); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = "#8df238"; ctx.beginPath(); ctx.moveTo(-6,5); ctx.lineTo(8,11); ctx.lineTo(-6,17); ctx.closePath(); ctx.fill();
      } else if (page === "about") {
        ctx.beginPath(); ctx.arc(0,-10,9,0,Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-19,19); ctx.bezierCurveTo(-18,2,18,2,19,19); ctx.stroke();
        ctx.strokeStyle = "#8df238"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0,-10,3,0,Math.PI*2); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.roundRect(-21,-14,42,29,4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-19,-11); ctx.lineTo(0,4); ctx.lineTo(19,-11); ctx.stroke();
        ctx.strokeStyle = "#8df238"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(17,15,4+pulse*2,0,Math.PI*2); ctx.stroke();
      }
      ctx.restore();

      ctx.beginPath(); ctx.arc(49,48,3+pulse*1.4,0,Math.PI*2);
      ctx.fillStyle = "#8df238"; ctx.shadowColor = "#8df238"; ctx.shadowBlur = 5+pulse*8; ctx.fill(); ctx.shadowBlur = 0;
      link.href = canvas.toDataURL("image/png");
      requestAnimationFrame(draw);
    };

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) draw(0);
    else requestAnimationFrame(draw);
  }
  installAnimatedFavicon();


  // Desktop pointer parallax for the Home portrait. Movement is deliberately subtle.
  const portraitFrame = document.querySelector(".portrait-frame");
  const portraitImage = portraitFrame?.querySelector("img");
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (portraitFrame && portraitImage && !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pointerX = 0, pointerY = 0, frameId = 0;
    const updatePortrait = () => {
      portraitFrame.style.transform = `perspective(900px) rotateY(${pointerX * 3.2}deg) rotateX(${-pointerY * 3.2}deg) translate3d(${pointerX * 5}px, ${pointerY * 5}px, 0)`;
      portraitImage.style.transform = `scale(1.07) translate3d(${pointerX * -8}px, ${pointerY * -8}px, 0)`;
      frameId = 0;
    };
    portraitFrame.addEventListener("pointermove", event => {
      const rect = portraitFrame.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2;
      if (!frameId) frameId = requestAnimationFrame(updatePortrait);
    });
    portraitFrame.addEventListener("pointerleave", () => {
      pointerX = 0; pointerY = 0;
      if (!frameId) frameId = requestAnimationFrame(updatePortrait);
    });
  }

})();