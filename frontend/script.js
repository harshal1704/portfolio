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


// 4. Contact Form - Resend API + Cloudflare Turnstile

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitButton = contactForm.querySelector(".btn-submit");

// Backend API URL
const API_URL =
  "https://portfolio-backend-kappa-sable.vercel.app/api/contact";

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // 1. Get Cloudflare CAPTCHA token
  const token = window.turnstile?.getResponse();

  // 2. Check CAPTCHA verification
  if (!token) {
    formStatus.style.color = "#ef4444";
    formStatus.textContent = "Please complete the CAPTCHA.";
    return;
  }

  // 3. Collect form data
  const formData = {
    name: contactForm.elements.name.value.trim(),
    email: contactForm.elements.email.value.trim(),
    subject: contactForm.elements.subject.value.trim(),
    message: contactForm.elements.message.value.trim(),
    token: token
  };

  // 4. Update button status
  submitButton.disabled = true;
  submitButton.textContent = "SENDING...";

  formStatus.style.color = "#a855f7";
  formStatus.textContent = "Sending your message...";

  try {
    // 5. Send data to backend
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    // 6. Success message
    formStatus.style.color = "#4ade80";
    formStatus.textContent = "✓ Message sent successfully!";

    contactForm.reset();

  } catch (error) {
    // 7. Error handling
    formStatus.style.color = "#ef4444";
    formStatus.textContent =
      "Failed to send message. Please try again.";

    console.error("Contact API Error:", error);

  } finally {
    // 8. Restore button
    submitButton.disabled = false;
    submitButton.textContent = "SEND MESSAGE ✈";

    // 9. Reset Cloudflare CAPTCHA
    window.turnstile?.reset();
  }
});
