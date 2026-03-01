// / Smooth Scroll (agar CSS me nahi lagaya ho to)
// ===============================
document.documentElement.style.scrollBehavior = "smooth";


// ===============================
// Sticky Navbar
// ===============================
window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    header.classList.toggle("sticky", window.scrollY > 50);
});


// ===============================
// Active Navbar Link on Scroll
// ===============================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// ===============================
// Hire Me Button Alert
// ===============================
const hireBtn = document.querySelector(".btn-1");

if (hireBtn) {
    hireBtn.addEventListener("click", function () {
        alert("Thank you for showing interest! 😊");
    });
}


// ===============================
// Contact Form Validation
// ===============================
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.querySelector("input[placeholder='Full Name']").value.trim();
        const email = document.querySelector("input[type='email']").value.trim();
        const message = document.querySelector("textarea").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill all required fields!");
        } else {
            alert("Message sent successfully! ✅");
            form.reset();
        }
    });
}


// ===============================
// Simple Scroll Animation
// ===============================
const revealElements = document.querySelectorAll(".project-card, .skill-box, .education-card");

window.addEventListener("scroll", function () {
    revealElements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

// Initial hidden state
revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 0.6s ease";
});