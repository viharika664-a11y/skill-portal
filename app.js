// =====================================================
// app.js: the main controller of the website
// =====================================================

// Each section file adds its own function here.
// Example: SECTION_RENDERERS.skills = function (view) { ... }
const SECTION_RENDERERS = {};

// Current language ('en' or 'kn'). Saved in the browser so it stays after refresh.
let currentLang = localStorage.getItem("lang") || "en";

// Button, heading, and message text in both languages.
const UI = {
  en: {
    siteName: "Skill Portal",
    welcome: "Welcome to",
    welcomeText: "Find skill courses, government schemes, jobs and internships in one place. Enter your details to see what fits you best.",
    searchPlaceholder: "Search courses, schemes or jobs...",
    searchBtn: "Search",
    quick: "Quick access",
    latestJobs: "Latest job opportunities",
    popularCourses: "Popular skill courses",
    schemes: "Government schemes",
    featured: "Featured training programs",
    announcements: "Announcements",
    about: "About us",
    aboutText: "This portal gives young people, women and farmers in villages and towns skill courses, government schemes and job information in one place.",
    contact: "Contact us",
    name: "Your name",
    email: "Your email",
    message: "Your message",
    send: "Send",
    thanks: "Thank you! Your message has been saved.",
    noResults: "No results found.",
    viewSection: "View section",
    comingSoon: "This section will be added in the next step.",
    footer: "Skills for Everyone. Opportunities for Everyone."
  },
  kn: {
    siteName: "ಕೌಶಲ್ಯ ಪೋರ್ಟಲ್",
    welcome: "ಸ್ವಾಗತ",
    welcomeText: "ಕೌಶಲ್ಯ ತರಬೇತಿ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಉದ್ಯೋಗ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್ ಮಾಹಿತಿ ಒಂದೇ ಕಡೆ. ನಿಮ್ಮ ವಿವರ ನಮೂದಿಸಿ, ನಿಮಗೆ ಸೂಕ್ತವಾದದ್ದನ್ನು ನೋಡಿ.",
    searchPlaceholder: "ಕೋರ್ಸ್, ಯೋಜನೆ ಅಥವಾ ಉದ್ಯೋಗ ಹುಡುಕಿ...",
    searchBtn: "ಹುಡುಕಿ",
    quick: "ತ್ವರಿತ ಪ್ರವೇಶ",
    latestJobs: "ಇತ್ತೀಚಿನ ಉದ್ಯೋಗಾವಕಾಶಗಳು",
    popularCourses: "ಜನಪ್ರಿಯ ಕೌಶಲ್ಯ ಕೋರ್ಸ್‌ಗಳು",
    schemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    featured: "ವಿಶೇಷ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳು",
    announcements: "ಪ್ರಕಟಣೆಗಳು",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    aboutText: "ಈ ಪೋರ್ಟಲ್ ಹಳ್ಳಿ ಮತ್ತು ಪಟ್ಟಣದ ಯುವಜನರು, ಮಹಿಳೆಯರು ಮತ್ತು ರೈತರಿಗೆ ಕೌಶಲ್ಯ ಕೋರ್ಸ್‌ಗಳು, ಯೋಜನೆಗಳು ಮತ್ತು ಉದ್ಯೋಗ ಮಾಹಿತಿಯನ್ನು ಒಂದೇ ಕಡೆ ನೀಡುತ್ತದೆ.",
    contact: "ಸಂಪರ್ಕಿಸಿ",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    email: "ನಿಮ್ಮ ಇಮೇಲ್",
    message: "ನಿಮ್ಮ ಸಂದೇಶ",
    send: "ಕಳುಹಿಸಿ",
    thanks: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಸಂದೇಶ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.",
    noResults: "ಯಾವುದೇ ಫಲಿತಾಂಶ ಸಿಕ್ಕಿಲ್ಲ.",
    viewSection: "ವಿಭಾಗ ನೋಡಿ",
    comingSoon: "ಈ ವಿಭಾಗ ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಸೇರಿಸಲಾಗುವುದು.",
    footer: "ಎಲ್ಲರಿಗೂ ಕೌಶಲ್ಯ. ಎಲ್ಲರಿಗೂ ಅವಕಾಶ."
  }
};

// Get text for the current language
function t(key) {
  const dict = UI[currentLang] || UI.en;
  return dict[key] || UI.en[key] || key;
}

// Get the section name in the current language
function sectionName(section) {
  return currentLang === "kn" ? section.kn : section.en;
}

// ----- Menu -----
function buildNav() {
  document.getElementById("mainNav").innerHTML = SECTIONS.map(s =>
    `<a href="#${s.id}" data-nav="${s.id}">${s.icon} ${sectionName(s)}</a>`
  ).join("");
}

// ----- Placeholder for sections not built yet -----
function renderPlaceholder(view, section) {
  view.innerHTML = `
    <div class="page-head reveal"><h1>${section.icon} ${sectionName(section)}</h1></div>
    <div class="card reveal"><p>${t("comingSoon")}</p></div>`;
}

// ----- Router: shows the section that matches the web address (#skills, #jobs, etc.) -----
function route() {
  const id = (location.hash || "#home").slice(1);
  const section = SECTIONS.find(s => s.id === id) || SECTIONS[0];
  const view = document.getElementById("app");

  const render = SECTION_RENDERERS[section.id];
  if (render) {
    render(view);
  } else {
    renderPlaceholder(view, section);
  }

  // Highlight the active menu item and keep it visible on phones
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.classList.toggle("active", a.dataset.nav === section.id));
  document.querySelector("#mainNav a.active")?.scrollIntoView({ inline: "center", block: "nearest" });

  document.title = `${sectionName(section)} · ${currentLang === "kn" ? SITE.nameKn : SITE.name}`;
  observeReveal();
}

// ----- Language -----
function applyLang() {
  document.documentElement.lang = currentLang;
  document.body.classList.toggle("kn", currentLang === "kn");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById("langBtn").textContent = currentLang === "kn" ? "English" : "ಕನ್ನಡ";
  buildNav();
  route();
}

// ----- Theme (light / dark) -----
function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
  document.getElementById("themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
}

// ----- Scroll animation: adds 'show' when an element enters the screen -----
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeReveal() {
  document.querySelectorAll(".reveal:not(.show)").forEach(el => revealObserver.observe(el));
}

// ----- 3D tilt effect for cards -----
// Mouse moves over a card: calculate the angle and store it in CSS variables.
document.addEventListener("mousemove", e => {
  const card = e.target.closest && e.target.closest(".tilt");
  if (!card) return;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;   // -0.5 to 0.5
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty("--ry", (x * 14) + "deg");
  card.style.setProperty("--rx", (-y * 14) + "deg");
});

// Mouse leaves the card: return it to flat
document.addEventListener("mouseout", e => {
  const card = e.target.closest && e.target.closest(".tilt");
  if (card && !card.contains(e.relatedTarget)) {
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }
});

// ----- Start the site once the page is ready -----
document.addEventListener("DOMContentLoaded", () => {
  setTheme(localStorage.getItem("theme") || "light");

  document.getElementById("themeBtn").addEventListener("click", () =>
    setTheme(document.body.classList.contains("dark") ? "light" : "dark"));

  document.getElementById("langBtn").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "kn" : "en";
    localStorage.setItem("lang", currentLang);
    applyLang();
  });

  window.addEventListener("hashchange", () => {
    route();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  applyLang();
});