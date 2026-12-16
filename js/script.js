/* shared behaviour: mobile navigation, hero search, and stat counters */
(function () {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navIcon = navToggle ? navToggle.querySelector("i") : null;
    const header = document.querySelector(".header");

    if (navToggle && navMenu && navIcon) {
        const openMenu = () => {
            navMenu.classList.add("is-open");
            navToggle.setAttribute("aria-expanded", "true");
            navIcon.classList.remove("fa-bars-staggered");
            navIcon.classList.add("fa-xmark");
        };

        const closeMenu = () => {
            navMenu.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
            navIcon.classList.remove("fa-xmark");
            navIcon.classList.add("fa-bars-staggered");
        };

        navToggle.addEventListener("click", () => {
            if (navMenu.classList.contains("is-open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        navMenu.querySelectorAll("a").forEach((item) => {
            item.addEventListener("click", () => {
                if (window.innerWidth < 1024) {
                    closeMenu();
                }
            });
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth >= 1024) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
                closeMenu();
                navToggle.focus();
            }
        });
    }

    if (header) {
        const onScroll = () => {
            header.classList.toggle("is-scrolled", window.scrollY > 8);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    const heroSearchBtn = document.getElementById("heroSearchBtn");
    const heroSearchInput = document.getElementById("heroSearchInput");

    if (heroSearchBtn && heroSearchInput) {
        const goToProperties = () => {
            const query = heroSearchInput.value.trim();
            window.location.href = query
                ? "properties.html?q=" + encodeURIComponent(query)
                : "properties.html";
        };

        heroSearchBtn.addEventListener("click", goToProperties);
        heroSearchInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                goToProperties();
            }
        });
    }

    const counters = document.querySelectorAll(".statNumber[data-target]");

    if (counters.length) {
        const formatter = new Intl.NumberFormat("en-US");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const animateCounter = (element) => {
            const target = Number(element.getAttribute("data-target")) || 0;
            const suffix = element.getAttribute("data-suffix") || "";
            const duration = 1600;
            const start = performance.now();

            const tick = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = Math.round(target * eased);
                element.textContent = formatter.format(value) + suffix;

                if (progress < 1) {
                    requestAnimationFrame(tick);
                }
            };

            requestAnimationFrame(tick);
        };

        if (reduceMotion || !("IntersectionObserver" in window)) {
            counters.forEach((counter) => {
                const target = Number(counter.getAttribute("data-target")) || 0;
                const suffix = counter.getAttribute("data-suffix") || "";
                counter.textContent = formatter.format(target) + suffix;
            });
        } else {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.4 }
            );

            counters.forEach((counter) => observer.observe(counter));
        }
    }
})();
