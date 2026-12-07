// ==============================
// MOBILE NAVBAR
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");

    menuToggle.textContent = navbar.classList.contains("active")
        ? "✕"
        : "☰";
});


// Menutup menu setelah link diklik

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ==============================
// ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(
    ".section-title, .about-content, .card, .timeline-item, .gallery-item, .contact-form"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(function (element) {
    observer.observe(element);
});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const ciri = document.getElementById("ciri").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    // Validasi input

    if (!nama || !email || !pesan) {
        formMessage.textContent =
            "Mohon lengkapi semua data yang wajib diisi.";

        return;
    }

    if (!gender) {
        formMessage.textContent =
            "Silakan pilih jenis kelamin terlebih dahulu.";

        return;
    }

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    // Menampilkan hasil validasi

    formMessage.textContent =
        "Terima kasih, " + nama +
        "! Data formulir berhasil divalidasi. " +
        "Namun, pesan belum dikirim ke server.";

    console.log("Data Contact Form:");

    console.log({
        nama: nama,
        email: email,
        gender: gender.value,
        ciri: ciri,
        pesan: pesan
    });

});


// ==============================
// RESET FORM
// ==============================

contactForm.addEventListener("reset", function () {

    formMessage.textContent = "";

});
