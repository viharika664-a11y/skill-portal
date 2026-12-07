// js/sections/admin.js
// Section 15: Admin Dashboard
// Overview for admins: totals, registered users, recent feedback and announcements.
// Only logged-in admins can open this page.

const AD_USERS_KEY = "sp_users";
const AD_SESSION_KEY = "sp_session";
const AD_ANN_KEY = "sp_announcements";
const AD_MSG_KEY = "sp_feedback";

let adView = null; // the area where this section is drawn

function adText(en, kn) {
  return localStorage.getItem("lang") === "kn" ? kn : en;
}

function adEsc(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Reads a saved list or object from localStorage. Returns fallback if missing or broken.
function adRead(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value == null ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

function adDate(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString();
}

// Newest first
function adByDate(a, b) {
  return String(b.date || "").localeCompare(String(a.date || ""));
}

// Section tile for quick links. Uses the picture tile if thumbs.js is loaded.
function adTile(sec) {
  if (typeof sectionTile === "function") return sectionTile(sec);
  return `
    <a class="card tilt reveal course-link" href="#${sec.id}">
      <div class="course-body"><h3>${sec.icon} ${sectionName(sec)}</h3></div>
    </a>`;
}

// Entry point called by the menu router
SECTION_RENDERERS.admin = function (view) {
  adView = view;
  try {
    adRender(view);
  } catch (err) {
    console.error("Admin Dashboard error:", err);
    view.innerHTML = `
      <div class="card auth-card reveal">
        <h3>${adText("Admin Dashboard could not open", "ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಲಾಗಲಿಲ್ಲ")}</h3>
        <p>${adEsc(err.message)}</p>
        <p>${adText(
          "Press F12, open the Console tab, and send me the red message.",
          "F12 ಒತ್ತಿ, Console ಟ್ಯಾಬ್ ತೆರೆದು, ಕೆಂಪು ಸಂದೇಶವನ್ನು ನನಗೆ ಕಳುಹಿಸಿ."
        )}</p>
      </div>`;
  }
};

function adRender(view) {
  const sec = SECTIONS.find(s => s.id === "admin");
  const head = `
    <div class="section-head reveal">
      <h2>${sec ? sectionName(sec) : ""}</h2>
      <p>${adText(
        "Overview of users, feedback, and announcements. Publish and manage feedback in Announcements & Feedback.",
        "ಬಳಕೆದಾರರು, ಅಭಿಪ್ರಾಯಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳ ಸಾರಾಂಶ. ಪ್ರಕಟಣೆ ಮತ್ತು ಅಭಿಪ್ರಾಯ ನಿರ್ವಹಣೆ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಅಭಿಪ್ರಾಯಗಳು ವಿಭಾಗದಲ್ಲಿದೆ."
      )}</p>
    </div>`;

  const session = adRead(AD_SESSION_KEY, null);

  // Not logged in
  if (!session || !session.email) {
    view.innerHTML = head + `
      <div class="card auth-card reveal">
        <h3>${adText("Please log in first", "ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಆಗಿ")}</h3>
        <p>${adText(
          "The Admin Dashboard is only for portal admins.",
          "ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪೋರ್ಟಲ್ ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ."
        )}</p>
        <div class="auth-actions">
          <a class="auth-btn" href="#register">${adText("Registration & Login", "ನೋಂದಣಿ ಮತ್ತು ಲಾಗಿನ್")}</a>
        </div>
      </div>`;
    return;
  }

  // Logged in as a student
  if (session.role !== "admin") {
    view.innerHTML = head + `
      <div class="card auth-card reveal">
        <h3>${adText("Admins only", "ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ")}</h3>
        <p>${adText(
          "Your account is a student account. Please go to your User Dashboard.",
          "ನಿಮ್ಮ ಖಾತೆ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬಳಕೆದಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ."
        )}</p>
        <div class="auth-actions">
          <a class="auth-btn" href="#dashboard">${adText("Go to User Dashboard", "ಬಳಕೆದಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ")}</a>
        </div>
      </div>`;
    return;
  }

  // Admin: gather the data
  const users = adRead(AD_USERS_KEY, []);
  const announcements = adRead(AD_ANN_KEY, []).slice().sort(adByDate);
  const feedback = adRead(AD_MSG_KEY, []).slice().sort(adByDate);

  const adminCount = users.filter(u => u.role === "admin").length;
  const studentCount = users.length - adminCount;
  const newCount = feedback.filter(f => !f.reviewed).length;
  const avg = feedback.length
    ? (feedback.reduce((sum, f) => sum + Number(f.rating), 0) / feedback.length).toFixed(1)
    : "-";

  // Feedback count per topic
  const perCat = {};
  feedback.forEach(f => {
    const c = f.category || "Other";
    perCat[c] = (perCat[c] || 0) + 1;
  });
  const catRows = Object.keys(perCat).length
    ? Object.keys(perCat).map(c => `<li>${adEsc(c)}: ${perCat[c]}</li>`).join("")
    : `<li>-</li>`;

  // Latest 10 users (newest registrations are at the end of the saved list)
  const recentUsers = users.slice().reverse().slice(0, 10);
  const userRows = recentUsers.length
    ? recentUsers.map(u => `
        <tr>
          <td>${adEsc(u.name)}</td>
          <td>${adEsc(u.email)}</td>
          <td>${adEsc(u.phone || "-")}</td>
          <td>${u.role === "admin"
            ? adText("Admin", "ನಿರ್ವಾಹಕ")
            : adText("Student", "ವಿದ್ಯಾರ್ಥಿ")}</td>
        </tr>`).join("")
    : `<tr><td colspan="4">${adText("No users yet.", "ಇನ್ನೂ ಯಾವುದೇ ಬಳಕೆದಾರರಿಲ್ಲ.")}</td></tr>`;

  // Latest 3 feedback and announcements
  const recentFeedback = feedback.slice(0, 3);
  const recentAnn = announcements.slice(0, 3);

  const feedbackHTML = recentFeedback.length
    ? `<div class="fb-grid">${recentFeedback.map(f => `
        <div class="card fb-card reveal ${f.reviewed ? "fb-reviewed" : ""}">
          <h3>${adEsc(f.category)} · ${adEsc(f.rating)} / 5</h3>
          <p class="fb-meta">${adEsc(f.name || adText("Anonymous", "ಅನಾಮಧೇಯ"))} · ${adDate(f.date)} ·
            ${f.reviewed ? adText("Reviewed", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ") : adText("New", "ಹೊಸದು")}</p>
          <p>${adEsc(f.message)}</p>
        </div>`).join("")}</div>`
    : `<p>${adText("No feedback yet.", "ಇನ್ನೂ ಯಾವುದೇ ಅಭಿಪ್ರಾಯಗಳಿಲ್ಲ.")}</p>`;

  const annHTML = recentAnn.length
    ? `<div class="fb-grid">${recentAnn.map(a => `
        <div class="card fb-card reveal">
          <h3>${adEsc(a.title)}</h3>
          <p class="fb-meta">${adDate(a.date)}</p>
          <p>${adEsc(a.message)}</p>
        </div>`).join("")}</div>`
    : `<p>${adText("No announcements yet.", "ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.")}</p>`;

  const quickIds = ["feedback", "register", "dashboard"];
  const quickTiles = SECTIONS
    .filter(s => quickIds.includes(s.id))
    .map(adTile)
    .join("");

  view.innerHTML = head + `
    <div class="card auth-card reveal db-hero">
      <h3>${adText("Welcome", "ಸ್ವಾಗತ")}, ${adEsc(session.name)}</h3>
      <p>${adText("Role", "ಪಾತ್ರ")}: <strong>${adText("Admin (portal staff)", "ನಿರ್ವಾಹಕ (ಪೋರ್ಟಲ್ ಸಿಬ್ಬಂದಿ)")}</strong></p>
    </div>

    <div class="fb-stats">
      <div class="card fb-stat"><strong>${users.length}</strong><span>${adText("Registered users", "ನೋಂದಾಯಿತ ಬಳಕೆದಾರರು")}</span></div>
      <div class="card fb-stat"><strong>${studentCount}</strong><span>${adText("Students", "ವಿದ್ಯಾರ್ಥಿಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${adminCount}</strong><span>${adText("Admins", "ನಿರ್ವಾಹಕರು")}</span></div>
      <div class="card fb-stat"><strong>${announcements.length}</strong><span>${adText("Announcements", "ಪ್ರಕಟಣೆಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${feedback.length}</strong><span>${adText("Feedback received", "ಸ್ವೀಕರಿಸಿದ ಅಭಿಪ್ರಾಯಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${newCount}</strong><span>${adText("New feedback", "ಹೊಸ ಅಭಿಪ್ರಾಯಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${avg}</strong><span>${adText("Average rating", "ಸರಾಸರಿ ರೇಟಿಂಗ್")}</span></div>
    </div>

    <h3 class="fb-title">${adText("Registered users (latest 10)", "ನೋಂದಾಯಿತ ಬಳಕೆದಾರರು (ಇತ್ತೀಚಿನ 10)")}</h3>
    <div class="card auth-card ad-scroll">
      <table class="ad-table">
        <thead>
          <tr>
            <th>${adText("Name", "ಹೆಸರು")}</th>
            <th>${adText("Email", "ಇಮೇಲ್")}</th>
            <th>${adText("Phone", "ಫೋನ್")}</th>
            <th>${adText("Role", "ಪಾತ್ರ")}</th>
          </tr>
        </thead>
        <tbody>${userRows}</tbody>
      </table>
    </div>

    <h3 class="fb-title">${adText("Feedback by topic", "ವಿಷಯದ ಪ್ರಕಾರ ಅಭಿಪ್ರಾಯಗಳು")}</h3>
    <div class="card auth-card">
      <ul>${catRows}</ul>
    </div>

    <h3 class="fb-title">${adText("Latest feedback", "ಇತ್ತೀಚಿನ ಅಭಿಪ್ರಾಯಗಳು")}</h3>
    ${feedbackHTML}

    <h3 class="fb-title">${adText("Latest announcements", "ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳು")}</h3>
    ${annHTML}

    <h3 class="fb-title">${adText("Quick links", "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು")}</h3>
    <div class="course-grid">${quickTiles}</div>
  `;
}