// =====================
// Navbar Scroll Effect
// =====================
const navbar = document.getElementById("navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        const shouldHaveTransparentBehavior =
            navbar.classList.contains("transparent") || navbar.classList.contains("scrolled-active");

        // Only apply scroll effect if the navbar is meant to start transparent (home page behavior)
        if (!shouldHaveTransparentBehavior) return;

        if (window.scrollY > 50) {
            navbar.classList.remove("transparent");
            navbar.classList.add("solid");
            navbar.classList.add("scrolled-active"); // marks scroll mode
        } else {
            navbar.classList.add("transparent");
            navbar.classList.remove("solid");
            navbar.classList.remove("scrolled-active"); // IMPORTANT: allow clean reset
        }
    });
}

// =====================
// Animated Counter
// =====================
const counters = document.querySelectorAll(".counter");

if (counters.length > 0) {
    const animateCounter = (counterEl) => {
        const target = Number(counterEl.getAttribute("data-target"));

        if (!Number.isFinite(target)) {
            counterEl.innerText = "0";
            return;
        }

        const durationMs = 1200; // total animation time
        const start = 0;
        const startTime = performance.now();

        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1); // clamp 0..1

            const value = Math.round(start + (target - start) * progress);
            counterEl.innerText = value.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                counterEl.innerText = target.toLocaleString();
            }
        };

        requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            });
        },
        { threshold: 0.4 } // runs when ~40% visible
    );

    counters.forEach((counter) => observer.observe(counter));
}

// =====================
// Scroll Reveal Animation
// =====================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");

            // STAGGER LOGIC: If the target has a grid, animate children sequentially
            const grid = entry.target.querySelector('.card-grid, .admin-grid, .schedule-grid');
            if (grid) {
                const children = Array.from(grid.children);
                children.forEach((child, index) => {
                    child.style.opacity = '0';
                    child.style.animation = `fadeInUpCard 0.6s ease forwards ${index * 0.1}s`;
                });
            }

            observer.unobserve(entry.target); // Reveal once
        }
    });
}, {
    threshold: 0.15, // Trigger when 15% visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before bottom
});

revealElements.forEach(el => revealObserver.observe(el));
