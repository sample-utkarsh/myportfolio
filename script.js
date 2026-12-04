// ========== 1. MOBILE MENU ==========
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ========== 2. TYPING TEXT ANIMATION ==========
const phrases = ["Aspiring Front-End Developer", "CSE Student", "Creative Problem Solver"];
const typedEl = document.getElementById("typed");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const current = phrases[phraseIndex];
  charIndex += deleting ? -1 : 1;
  typedEl.textContent = current.slice(0, charIndex);

  let delay = deleting ? 40 : 90;
  if (!deleting && charIndex === current.length) {
    delay = 1600;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

// ========== 3. FADE-IN ON SCROLL ==========
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ========== 4. HIGHLIGHT ACTIVE NAV LINK (THROTTLED) ==========
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        let current = "home";
        sections.forEach((sec) => {
          if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
        });
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${current}`)
        );
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);

// ========== 5. PROJECT PLACEHOLDER BUTTONS ==========
const projectNote = document.getElementById("projectNote");
document.querySelectorAll("[data-project]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (btn.getAttribute("href") === "#") {
      e.preventDefault();
      projectNote.textContent = `"${btn.dataset.project}" link coming soon.`;
    }
  });
});

// ========== 6. CONTACT FORM (MAILTO FALLBACK) ==========
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    formNote.textContent = "Please enter your name, a valid email, and a message.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:utkarshkumarsinghkasia@gmail.com?subject=${subject}&body=${body}`;
  formNote.textContent = "Opening your email app. Press send there to deliver the message.";
});
