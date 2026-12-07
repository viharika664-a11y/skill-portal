// js/sections/dashboard.js
// Section 14: User Dashboard
// Shows the logged-in user's details, latest announcements, and their own feedback.

const DB_ANN_KEY = "sp_announcements";
const DB_MSG_KEY = "sp_feedback";
const DB_USERS_KEY = "sp_users";
const DB_SESSION_KEY = "sp_session";

let dbView = null; // the area where this section is drawn

function dbText(en, kn) {
  return localStorage.getItem("lang") === "kn" ? kn : en;
}

function dbEsc(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Reads a saved list or object from localStorage. Returns fallback if missing or broken.
function dbRead(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value == null ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

function dbDate(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString();
}

// Newest first
function dbByDate(a, b) {
  return String(b.date || "").localeCompare(String(a.date || ""));
}

// Section tile for quick links. Uses the picture tile if thumbs.js is loaded.
function dbTile(sec) {
  if (typeof sectionTile === "function") return sectionTile(sec);
  return `
    <a class="card tilt reveal course-link" href="#${sec.id}">
      <div class="course-body"><h3>${sec.icon} ${sectionName(sec)}</h3></div>
    </a>`;
}

function dbLogout() {
  localStorage.removeItem(DB_SESSION_KEY);
  SECTION_RENDERERS.dashboard(dbView);
  if (typeof observeReveal === "function") observeReveal();
}

// Entry point called by the menu router
SECTION_RENDERERS.dashboard = function (view) {
  dbView = view;
  try {
    dbRender(view);
  } catch (err) {
    console.error("User Dashboard error:", err);
    view.innerHTML = `
      <div class="card auth-card reveal">
        <h3>${dbText("User Dashboard could not open", "ಬಳಕೆದಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಲಾಗಲಿಲ್ಲ")}</h3>
        <p>${dbEsc(err.message)}</p>
        <p>${dbText(
          "Press F12, open the Console tab, and send me the red message.",
          "F12 ಒತ್ತಿ, Console ಟ್ಯಾಬ್ ತೆರೆದು, ಕೆಂಪು ಸಂದೇಶವನ್ನು ನನಗೆ ಕಳುಹಿಸಿ."
        )}</p>
      </div>`;
  }
};

function dbRender(view) {
  const sec = SECTIONS.find(s => s.id === "dashboard");
  const head = `
    <div class="section-head reveal">
      <h2>${sec ? sectionName(sec) : ""}</h2>
      <p>${dbText(
        "Your details, the latest announcements, and your feedback.",
        "ನಿಮ್ಮ ವಿವರಗಳು, ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ನಿಮ್ಮ ಅಭಿಪ್ರಾಯಗಳು."
      )}</p>
    </div>`;

  const session = dbRead(DB_SESSION_KEY, null);

  // Not logged in: ask the user to log in first
  if (!session || !session.email) {
    view.innerHTML = head + `
      <div class="card auth-card reveal">
        <h3>${dbText("Please log in first", "ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಆಗಿ")}</h3>
        <p>${dbText(
          "Your dashboard appears after you log in.",
          "ನೀವು ಲಾಗಿನ್ ಆದ ನಂತರ ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಕಾಣಿಸುತ್ತದೆ."
        )}</p>
        <div class="auth-actions">
          <a class="auth-btn" href="#register">${dbText("Registration & Login", "ನೋಂದಣಿ ಮತ್ತು ಲಾಗಿನ್")}</a>
        </div>
      </div>`;
    return;
  }

  // Logged in: gather the data
  const users = dbRead(DB_USERS_KEY, []);
  const user = users.find(u => u.email === session.email) || {};

  const allAnn = dbRead(DB_ANN_KEY, []);
  const announcements = allAnn.slice().sort(dbByDate).slice(0, 3);

  const allFb = dbRead(DB_MSG_KEY, []);
  const myName = String(session.name || "").trim().toLowerCase();
  const myFeedback = allFb
    .filter(f => String(f.name || "").trim().toLowerCase() === myName)
    .sort(dbByDate);
  const myReviewed = myFeedback.filter(f => f.reviewed).length;

  const isAdmin = session.role === "admin";
  const roleText = isAdmin
    ? dbText("Admin (portal staff)", "ನಿರ್ವಾಹಕ (ಪೋರ್ಟಲ್ ಸಿಬ್ಬಂದಿ)")
    : dbText("Student / Job seeker", "ವಿದ್ಯಾರ್ಥಿ / ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿ");

  const quickIds = ["skills", "vocational", "jobs", "internships", "schemes", "feedback"];
  const quickTiles = SECTIONS
    .filter(s => quickIds.includes(s.id))
    .map(dbTile)
    .join("");

  const announcementHTML = announcements.length === 0
    ? `<p>${dbText("No announcements yet.", "ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.")}</p>`
    : `<div class="fb-grid">${announcements.map(a => `
        <div class="card fb-card reveal">
          <h3>${dbEsc(a.title)}</h3>
          <p class="fb-meta">${dbDate(a.date)}</p>
          <p>${dbEsc(a.message)}</p>
        </div>`).join("")}</div>`;

  const feedbackHTML = myFeedback.length === 0
    ? `<p>${dbText(
        "You have not sent any feedback yet. Feedback is matched by your name, so use the same name you registered with.",
        "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಅಭಿಪ್ರಾಯ ಕಳುಹಿಸಿಲ್ಲ. ನೋಂದಣಿ ಸಮಯದ ಅದೇ ಹೆಸರನ್ನು ಬಳಸಿ."
      )}</p>`
    : `<div class="fb-grid">${myFeedback.map(f => `
        <div class="card fb-card reveal ${f.reviewed ? "fb-reviewed" : ""}">
          <h3>${dbEsc(f.category)} · ${dbEsc(f.rating)} / 5</h3>
          <p class="fb-meta">${dbDate(f.date)} · ${f.reviewed
            ? dbText("Reviewed", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ")
            : dbText("Waiting for review", "ಪರಿಶೀಲನೆಗೆ ಕಾಯುತ್ತಿದೆ")}</p>
          <p>${dbEsc(f.message)}</p>
        </div>`).join("")}</div>`;

  view.innerHTML = head + `
    <div class="card auth-card reveal db-hero">
      <h3>${dbText("Welcome", "ಸ್ವಾಗತ")}, ${dbEsc(session.name)}</h3>
      <p>${dbText("Role", "ಪಾತ್ರ")}: <strong>${roleText}</strong></p>
      <div class="auth-actions">
        ${isAdmin ? `<a class="auth-btn" href="#admin">${dbText("Go to Admin Dashboard", "ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ")}</a>` : ""}
        <button class="auth-btn ghost" id="dbLogout">${dbText("Log out", "ಲಾಗ್ ಔಟ್")}</button>
      </div>
    </div>

    <div class="fb-stats">
      <div class="card fb-stat"><strong>${myFeedback.length}</strong><span>${dbText("Feedback you sent", "ನೀವು ಕಳುಹಿಸಿದ ಅಭಿಪ್ರಾಯಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${myReviewed}</strong><span>${dbText("Reviewed by admin", "ಆಡಳಿತದಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ")}</span></div>
      <div class="card fb-stat"><strong>${allAnn.length}</strong><span>${dbText("Announcements", "ಪ್ರಕಟಣೆಗಳು")}</span></div>
    </div>

    <h3 class="fb-title">${dbText("My details", "ನನ್ನ ವಿವರಗಳು")}</h3>
    <div class="card auth-card db-profile">
      <p><strong>${dbText("Name", "ಹೆಸರು")}:</strong> ${dbEsc(session.name)}</p>
      <p><strong>${dbText("Email", "ಇಮೇಲ್")}:</strong> ${dbEsc(session.email)}</p>
      <p><strong>${dbText("Phone", "ಫೋನ್")}:</strong> ${dbEsc(user.phone || "-")}</p>
    </div>

    <h3 class="fb-title">${dbText("Latest announcements", "ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳು")}</h3>
    ${announcementHTML}

    <h3 class="fb-title">${dbText("My feedback", "ನನ್ನ ಅಭಿಪ್ರಾಯಗಳು")}</h3>
    ${feedbackHTML}

    <h3 class="fb-title">${dbText("Quick links", "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು")}</h3>
    <div class="course-grid">${quickTiles}</div>
  `;

  document.getElementById("dbLogout").onclick = dbLogout;
}