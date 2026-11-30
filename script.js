// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Header style and reading progress
const header = document.querySelector(".site-header");
const progress = document.getElementById("scrollProgress");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("scrolled", scrollTop > 20);
  progress.style.width = `${scrollable > 0 ? (scrollTop / scrollable) * 100 : 0}%`;
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Contact form: open the visitor's email application with a pre-filled message.
// Replace the recipient below with your real email address before publishing.
const contactForm = document.getElementById("contactForm");
const formHint = document.getElementById("formHint");
const portfolioEmail = "YOUR_EMAIL@example.com";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (portfolioEmail === "YOUR_EMAIL@example.com") {
    formHint.textContent = "Before using this form, replace YOUR_EMAIL@example.com in js/script.js and index.html with your real email address.";
    formHint.classList.add("form-warning");
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
