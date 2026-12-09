// =========================================================
// LIYA T — PORTFOLIO INTERACTIONS
// Vanilla JavaScript only. Keep customisations beginner-friendly.
// =========================================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");

// Mobile navigation: open/close the menu and close it after a link is chosen.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation item for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// Reveal cards and content as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// Simple typing animation. Edit this list to show your current learning topics.
const topics = ["Python basics", "web development", "database concepts", "Generative AI"];
const typingText = document.getElementById("typingText");
let topicIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeNextTopic() {
  const currentTopic = topics[topicIndex];
  typingText.textContent = currentTopic.substring(0, letterIndex);

  if (!deleting && letterIndex < currentTopic.length) {
    letterIndex++;
    setTimeout(typeNextTopic, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeNextTopic, 40);
  } else {
    deleting = !deleting;
    if (!deleting) topicIndex = (topicIndex + 1) % topics.length;
    setTimeout(typeNextTopic, 850);
  }
}
typeNextTopic();

// Dark/light theme toggle. The selected theme stays active while this page is open.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
});

// Back-to-top button appears after scrolling down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder links should not pretend that a repository or certificate exists.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Replace this placeholder with your real GitHub, demo or certificate URL.");
  });
});

// Resume link: add your own file named resume.pdf in the project root.
document.querySelector("[data-resume]").addEventListener("click", (event) => {
  // Let the browser download the file if it exists. If not, explain what to add.
  fetch("resume.pdf", { method: "HEAD" }).then((response) => {
    if (!response.ok) {
      event.preventDefault();
      alert("Add your latest resume as 'resume.pdf' in the main portfolio folder, then this button will work.");
    }
  }).catch(() => {
    // When opened directly from a local file, fetch may be blocked by the browser.
    // The download link remains available; add resume.pdf to the folder.
  });
});

// Basic contact form validation only — no server connection is configured.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    showFormMessage("Please complete all fields before continuing.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
    return;
  }

  showFormMessage("Your details look valid. This demo does not send messages — connect a backend or form service to receive them.", "success");
  contactForm.reset();
});

function showFormMessage(message, status) {
  formMessage.textContent = message;
  formMessage.className = `form-note ${status}`;
}
