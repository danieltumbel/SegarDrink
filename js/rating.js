
document.addEventListener("DOMContentLoaded", () => {
    const productCards = document.querySelectorAll(".product-card");
    const STORAGE_KEY = "segardrink_ratings";

    // Mengambil rating dari localStorage
    function getRatings() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        } catch (error) {
            return {};
        }
    }

    // Menyimpan rating
    function saveRatings(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    // Menghitung rata-rata rating
    function calculateAverage(ratings) {
        if (!ratings.length) return "0.0";

        const total = ratings.reduce((sum, value) => sum + value, 0);
        return (total / ratings.length).toFixed(1);
    }

    // Membuat tampilan bintang
    function createStars(value) {
        let stars = "";

        for (let i = 1; i <= 5; i++) {
            stars += i <= Math.round(value) ? "★" : "☆";
        }

        return stars;
    }

    // Memperbarui tampilan rating
    function updateRatingDisplay(card, productId) {
        const data = getRatings();
        const product = data[productId] || {
            ratings: [],
            myRating: 0
        };

        const average = calculateAverage(product.ratings);

        card.querySelector(".rating-average").textContent =
            product.ratings.length ? average : "-";

        card.querySelector(".rating-stars-display").textContent =
            createStars(Number(average));

        card.querySelector(".rating-count").textContent =
            `${product.ratings.length} penilaian`;

        card.querySelector(".rating-feedback").textContent =
            product.myRating
                ? `Rating kamu: ${product.myRating} dari 5 bintang`
                : "Belum memberikan rating";

        card.querySelectorAll(".rating-star").forEach((button) => {
            const starValue = Number(button.dataset.value);

            button.classList.toggle(
                "selected",
                starValue <= product.myRating
            );

            button.setAttribute(
                "aria-pressed",
                starValue === product.myRating ? "true" : "false"
            );
        });
    }

    // Memasang rating pada setiap produk
    productCards.forEach((card, index) => {
        const productId =
            card.dataset.productId ||
            card.dataset.name ||
            `produk-${index + 1}`;

        if (card.querySelector(".drink-rating")) return;

        const ratingElement = document.createElement("div");
        ratingElement.className = "drink-rating";

        ratingElement.innerHTML = `
            <div class="rating-summary">
                <span class="rating-stars-display">☆☆☆☆☆</span>
                <span class="rating-average">-</span>
                <span class="rating-count">0 penilaian</span>
            </div>

            <span class="rating-label">Berikan penilaian:</span>

            <div class="rating-input">
                ${[1, 2, 3, 4, 5].map(value => `
                    <button
                        type="button"
                        class="rating-star"
                        data-value="${value}"
                        aria-label="Beri ${value} bintang"
                        aria-pressed="false"
                    >★</button>
                `).join("")}
            </div>

            <div class="rating-feedback"></div>
        `;

        card.appendChild(ratingElement);

        // Event klik bintang
        ratingElement.querySelectorAll(".rating-star").forEach(button => {
            button.addEventListener("click", () => {
                const selectedRating = Number(button.dataset.value);
                const data = getRatings();

                if (!data[productId]) {
                    data[productId] = {
                        ratings: [],
                        myRating: 0
                    };
                }

                const product = data[productId];

                // Jika sudah pernah memberi rating,
                // ganti rating sebelumnya.
                if (product.myRating) {
                    const oldIndex = product.ratings.indexOf(
                        product.myRating
                    );

                    if (oldIndex !== -1) {
                        product.ratings[oldIndex] = selectedRating;
                    }
                } else {
                    product.ratings.push(selectedRating);
                }

                product.myRating = selectedRating;

                saveRatings(data);
                updateRatingDisplay(card, productId);
            });

            // Efek hover bintang
            button.addEventListener("mouseenter", () => {
                const value = Number(button.dataset.value);

                ratingElement.querySelectorAll(".rating-star")
                    .forEach(star => {
                        star.classList.toggle(
                            "hovered",
                            Number(star.dataset.value) <= value
                        );
                    });
            });

            button.addEventListener("mouseleave", () => {
                ratingElement.querySelectorAll(".rating-star")
                    .forEach(star => {
                        star.classList.remove("hovered");
                    });
            });
        });

        updateRatingDisplay(card, productId);
    });
});
