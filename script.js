// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// 2. Highlight Active Link on Scroll (Including #skills)
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']:not(.mobile-cta)");
const trackedTargets = ["home", "about", "skills", "work", "contact"];

window.addEventListener(
  "scroll",
  () => {
    const scrollPos = window.scrollY + 180;
    let current = "home";

    trackedTargets.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
      }
    });

    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  },
  { passive: true }
);

// 3. Smooth Scroll-Reveal for Cards
const revealElements = document.querySelectorAll(".pillar-card, .work-card, .contact-card");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

// 4. Contact Form Mailto Handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = contactForm.name.value;
  const email = contactForm.email.value;
  const subject = encodeURIComponent(contactForm.subject.value);
  const body = encodeURIComponent(
    `Hi Harshal,\n\n${contactForm.message.value}\n\nFrom: ${name} (${email})`
  );

  window.location.href = `mailto:harshalm612@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "✓ Opening your email app...";
});