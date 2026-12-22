document.addEventListener("DOMContentLoaded", () => {
  // ANIMASI HERO
  const heroTitle = document.querySelector(".contact-hero h1");
  const heroText = document.querySelector(".contact-hero p");
  const heroImage = document.querySelector(".contact-hero img");

  [heroTitle, heroText].forEach((element, index) => {
    if (!element) return;

    element.classList.add("contact-fade-up");
    element.style.animationDelay = `${index * 0.2}s`;
  });

  if (heroImage) {
    heroImage.classList.add("contact-slide-right");
  }

  // ANIMASI SCROLL REVEAL
  const animatedElements = document.querySelectorAll(
    ".contact-card, .contact-form, .contact-section-title, .contact-cta",
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("contact-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    animatedElements.forEach((element, index) => {
      element.classList.add("contact-reveal");
      element.style.transitionDelay = `${(index % 3) * 0.15}s`;
      observer.observe(element);
    });
  } else {
    animatedElements.forEach((element) => {
      element.classList.add("contact-visible");
    });
  }

  // ANIMASI INPUT FORM
  document
    .querySelectorAll(
      ".contact-form input, .contact-form textarea, .contact-form select",
    )
    .forEach((input) => {
      input.addEventListener("focus", () => {
        input.parentElement?.classList.add("input-focused");
      });

      input.addEventListener("blur", () => {
        input.parentElement?.classList.remove("input-focused");
      });
    });

  // ANIMASI TOMBOL
  document
    .querySelectorAll(".contact-page button, .contact-page .btn")
    .forEach((button) => {
      button.addEventListener("pointerdown", () => {
        button.classList.add("button-pressed");
      });

      ["pointerup", "pointerleave", "pointercancel"].forEach((event) => {
        button.addEventListener(event, () => {
          button.classList.remove("button-pressed");
        });
      });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  // NAVBAR MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");

      const isOpen = navMenu.classList.contains("active");
      menuToggle.setAttribute("aria-expanded", isOpen);

      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
  }

  // HERO ANIMATION
  const heroTitle = document.querySelector(".contact-hero h1");
  const heroText = document.querySelector(".contact-hero p");
  const heroImage = document.querySelector(".contact-hero-image");

  [heroTitle, heroText].forEach((element, index) => {
    if (element) {
      element.classList.add("contact-fade-up");
      element.style.animationDelay = `${index * 0.2}s`;
    }
  });

  if (heroImage) {
    heroImage.classList.add("contact-slide-right");
  }

  // SCROLL REVEAL
  const elements = document.querySelectorAll(
    ".contact-card, .contact-form-wrapper, " +
      ".contact-section-title, .faq-item, .contact-cta-content",
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("contact-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    elements.forEach((element, index) => {
      element.classList.add("contact-reveal");
      element.style.transitionDelay = `${(index % 3) * 0.12}s`;
      observer.observe(element);
    });
  } else {
    elements.forEach((element) => {
      element.classList.add("contact-visible");
    });
  }
});

// FORMULIR KIRIM PESAN WHATSAPP
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Ambil data formulir
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const subjek = document.getElementById("subjek").value;
    const pesan = document.getElementById("pesan").value.trim();

    // Nomor WhatsApp SegarDrink
    const nomorWhatsApp = "6281234567890";

    // Susun pesan otomatis
    const isiPesan = `
Halo SegarDrink!

Saya ingin menghubungi SegarDrink.

Nama: ${nama}
Email: ${email}
Subjek: ${subjek}

Pesan:
${pesan}

Terima kasih.
        `;

    // Buat URL WhatsApp
    const urlWhatsApp = `https://wa.me/${6289697728993}?text=${encodeURIComponent(isiPesan)}`;

    // Buka WhatsApp
    window.open(urlWhatsApp, "_blank");
  });
}
