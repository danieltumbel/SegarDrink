
// =================================
// MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${(index % 3) * 0.12}s`;
    revealObserver.observe(element);
});

// =================================
// PAGE TRANSITION
// =================================

const pageLinks = document.querySelectorAll(
    'a[href$=".html"]'
);

pageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const destination = link.href;

        // Aba baru tidak perlu animasi keluar
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        document.body.classList.add("page-leaving");

        setTimeout(() => {
            window.location.href = destination;
        }, 350);
    });
});
