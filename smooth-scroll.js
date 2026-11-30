/* =====================================
   NS CINEMATIC SCROLL REVEAL SYSTEM
===================================== */

(() => {
    const initScrollReveal = () => {
        const elements = document.querySelectorAll(`
            section,
            .project-card,
            .service-card,
            .info-card,
            .hero-content,
            .about-content,
            .contact-content,
            .section-title
        `);

        elements.forEach((element, index) => {
            if (
                element.closest("header, nav, footer") ||
                element.classList.contains("scroll-reveal")
            ) return;

            element.classList.add("scroll-reveal");
            element.style.transitionDelay = `${(index % 4) * 100}ms`;
        });

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.querySelectorAll(".scroll-reveal")
                .forEach(element => element.classList.add("is-visible"));
            return;
        }

        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(".scroll-reveal")
                .forEach(element => element.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                } else {
                    // Remove this line if you prefer each element to animate only once.
                    entry.target.classList.remove("is-visible");
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        document.querySelectorAll(".scroll-reveal")
            .forEach(element => observer.observe(element));
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initScrollReveal, { once: true });
    } else {
        initScrollReveal();
    }
})();
