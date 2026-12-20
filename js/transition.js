
/* =================================
   PAGE TRANSITION
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll(
        'a[href$=".html"], a[href^="index.html"], a[href^="menu.html"]'
    );

    links.forEach(link => {

        link.addEventListener("click", function (event) {

            const tujuan = link.getAttribute("href");

            // Abaikan link kosong dan link eksternal
            if (
                !tujuan ||
                tujuan.startsWith("#") ||
                link.target === "_blank" ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const url = new URL(tujuan, window.location.href);

            // Hanya animasikan perpindahan dalam website yang sama
            if (url.origin !== window.location.origin) {
                return;
            }

            // Abaikan jika halaman yang dituju sama
            if (
                url.pathname === window.location.pathname &&
                url.hash === window.location.hash
            ) {
                return;
            }

            event.preventDefault();

            document.body.classList.add("page-exit");

            setTimeout(() => {
                window.location.href = url.href;
            }, 350);

        });

    });

});


/* =================================
   SCROLL REVEAL
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".section-heading, .category-card, .product-card, .menu-heading"
    );

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elements.forEach(element => {
        observer.observe(element);
    });

});
