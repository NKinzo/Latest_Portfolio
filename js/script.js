(() => {
    const motionPreference = window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    if (motionPreference && !motionPreference.matches && "IntersectionObserver" in window) {
        const revealTargets = document.querySelectorAll(
            ".hero-content, .hero-portrait, .about-heading, .profile-image, .profile-info, " +
            ".detail-card, .portfolio-heading, .featured-project, .activity-card, " +
            ".contact-heading, .map-section, .contact-info"
        );
        const observer = new IntersectionObserver((entries, activeObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    activeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -24px 0px"
        });

        let activityIndex = 0;
        revealTargets.forEach((element) => {
            if (element.matches(".activity-card")) {
                element.style.setProperty("--reveal-delay", `${(activityIndex % 5) * 55}ms`);
                activityIndex += 1;
            }

            element.setAttribute("data-reveal", "");
            observer.observe(element);
        });

        document.documentElement.classList.add("motion-enabled");
    }

    if (motionPreference && motionPreference.matches) {
        return;
    }

    const mainPages = new Set(["index.html", "home.html", "portfolio.html", "contact.html"]);
    let isNavigating = false;

    document.addEventListener("click", (event) => {
        if (
            (motionPreference && motionPreference.matches) ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const link = event.target instanceof Element
            ? event.target.closest("a")
            : null;

        if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) {
            return;
        }

        const destination = new URL(link.href, window.location.href);
        const destinationPage = destination.pathname.split("/").pop().toLowerCase();

        if (
            destination.protocol !== window.location.protocol ||
            destination.host !== window.location.host ||
            !mainPages.has(destinationPage) ||
            destination.href === window.location.href ||
            destination.hash
        ) {
            return;
        }

        event.preventDefault();

        if (isNavigating) {
            return;
        }

        isNavigating = true;
        if (window.portfolioAudio) {
            window.portfolioAudio.playTransition();
        }
        document.body.classList.add("page-leaving");
        window.setTimeout(() => {
            window.location.assign(destination.href);
        }, 180);
    });
})();