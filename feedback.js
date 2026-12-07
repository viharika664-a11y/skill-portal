// js/sections/feedback.js
// Section 12: Announcements & Feedback
// Data is saved in this browser (localStorage). This is a local demo only.

const FB_ANN_KEY = "sp_announcements";
const FB_MSG_KEY = "sp_feedback";

let fbView = null;   // the area where this section is drawn
let fbNotice = "";   // short message shown after an action, such as "Thank you"

function fbText(en, kn) {
  return localStorage.getItem("lang") === "kn" ? kn : en;
}

function fbEsc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function fbLoad(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    return [];
  }
}

function fbSave(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function fbIsAdmin() {
  const s = window.SP_Auth ? window.SP_Auth.getSession() : null;
  return !!s && s.role === "admin";
}

function fbDate(iso) {
  return new Date(iso).toLocaleDateString();
}

function fbNewId() {
  return Date.now() + "-" + Math.random().toString(36).slice(2, 7);
}

// Redraws the section and turns on the scroll-reveal effect again
function fbRender() {
  SECTION_RENDERERS.feedback(fbView);
  if (typeof observeReveal === "function") observeReveal();
}

function fbAnnouncementList(list, admin) {
  if (list.length === 0) {
    return `<p>${fbText("No announcements yet.", "ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.")}</p>`;
  }
  return `<div class="fb-grid">${list.map(a => `
    <div class="card fb-card reveal">
      <h3>${fbEsc(a.title)}</h3>
      <p class="fb-meta">${fbDate(a.date)}</p>
      <p>${fbEsc(a.message)}</p>
      ${admin ? `<button class="auth-btn ghost" data-del-ann="${a.id}">${fbText("Delete", "ಅಳಿಸಿ")}</button>` : ""}
    </div>`).join("")}</div>`;
}

function fbFeedbackList(list) {
  if (list.length === 0) {
    return `<p>${fbText("No feedback yet.", "ಇನ್ನೂ ಯಾವುದೇ ಅಭಿಪ್ರಾಯಗಳಿಲ್ಲ.")}</p>`;
  }
  return `<div class="fb-grid">${list.map(f => `
    <div class="card fb-card reveal ${f.reviewed ? "fb-reviewed" : ""}">
      <h3>${fbEsc(f.category)} · ${fbEsc(f.rating)} / 5</h3>
      <p class="fb-meta">${fbEsc(f.name || fbText("Anonymous", "ಅನಾಮಧೇಯ"))} · ${fbDate(f.date)} ·
        ${f.reviewed ? fbText("Reviewed", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ") : fbText("New", "ಹೊಸದು")}</p>
      <p>${fbEsc(f.message)}</p>
      <button class="auth-btn ghost" data-review-msg="${f.id}">${
        f.reviewed ? fbText("Mark as new", "ಹೊಸದೆಂದು ಗುರುತಿಸಿ") : fbText("Mark as reviewed", "ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ")
      }</button>
      <button class="auth-btn ghost" data-del-msg="${f.id}">${fbText("Delete", "ಅಳಿಸಿ")}</button>
    </div>`).join("")}</div>`;
}

function fbStats(announcements, feedback) {
  const users = window.SP_Auth ? window.SP_Auth.getUsers() : [];
  const avg = feedback.length
    ? (feedback.reduce((sum, f) => sum + Number(f.rating), 0) / feedback.length).toFixed(1)
    : "-";
  const newCount = feedback.filter(f => !f.reviewed).length;

  const perCat = {};
  feedback.forEach(f => { perCat[f.category] = (perCat[f.category] || 0) + 1; });
  const catRows = Object.keys(perCat).map(c => `<li>${fbEsc(c)}: ${perCat[c]}</li>`).join("") || "<li>-</li>";

  return `
    <div class="fb-stats">
      <div class="card fb-stat"><strong>${users.length}</strong><span>${fbText("Registered users", "ನೋಂದಾಯಿತ ಬಳಕೆದಾರರು")}</span></div>
      <div class="card fb-stat"><strong>${announcements.length}</strong><span>${fbText("Announcements", "ಪ್ರಕಟಣೆಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${feedback.length}</strong><span>${fbText("Feedback received", "ಸ್ವೀಕರಿಸಿದ ಅಭಿಪ್ರಾಯಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${newCount}</strong><span>${fbText("New feedback", "ಹೊಸ ಅಭಿಪ್ರಾಯಗಳು")}</span></div>
      <div class="card fb-stat"><strong>${avg}</strong><span>${fbText("Average rating", "ಸರಾಸರಿ ರೇಟಿಂಗ್")}</span></div>
    </div>
    <div class="card auth-card">
      <h3>${fbText("Feedback by topic", "ವಿಷಯದ ಪ್ರಕಾರ ಅಭಿಪ್ರಾಯಗಳು")}</h3>
      <ul>${catRows}</ul>
    </div>`;
}

// Draws the section
SECTION_RENDERERS.feedback = function (view) {
  fbView = view;
  const sec = SECTIONS.find(s => s.id === "feedback");
  const admin = fbIsAdmin();
  const announcements = fbLoad(FB_ANN_KEY).sort((a, b) => b.date.localeCompare(a.date));
  const feedback = fbLoad(FB_MSG_KEY).sort((a, b) => b.date.localeCompare(a.date));
  const notice = fbNotice;
  fbNotice = "";

  view.innerHTML = `
    <div class="section-head reveal">
      <h2>${sec ? sectionName(sec) : ""}</h2>
      <p>${fbText(
        "Read the latest announcements. Send us your feedback to help improve the portal.",
        "ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳನ್ನು ಓದಿ. ಪೋರ್ಟಲ್ ಸುಧಾರಿಸಲು ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಕಳುಹಿಸಿ."
      )}</p>
    </div>

    ${notice ? `<p class="auth-msg ok fb-notice">${notice}</p>` : ""}

    <h3 class="fb-title">${fbText("Announcements", "ಪ್ರಕಟಣೆಗಳು")}</h3>
    ${fbAnnouncementList(announcements, admin)}

    <h3 class="fb-title">${fbText("Send feedback", "ಅಭಿಪ್ರಾಯ ಕಳುಹಿಸಿ")}</h3>
    <div class="card auth-card reveal">
      <form id="feedbackForm" class="auth-form">
        <label>${fbText("Your name (optional)", "ನಿಮ್ಮ ಹೆಸರು (ಐಚ್ಛಿಕ)")}
          <input name="name">
        </label>
        <label>${fbText("Topic", "ವಿಷಯ")}
          <select name="category">
            <option value="Course">${fbText("Course", "ಕೋರ್ಸ್")}</option>
            <option value="Job">${fbText("Job or internship", "ಉದ್ಯೋಗ ಅಥವಾ ಇಂಟರ್ನ್‌ಶಿಪ್")}</option>
            <option value="Scheme">${fbText("Government scheme", "ಸರ್ಕಾರಿ ಯೋಜನೆ")}</option>
            <option value="Website">${fbText("Website", "ವೆಬ್‌ಸೈಟ್")}</option>
            <option value="Other">${fbText("Other", "ಇತರೆ")}</option>
          </select>
        </label>
        <label>${fbText("Rating", "ರೇಟಿಂಗ್")}
          <select name="rating">
            <option value="5">5</option>
            <option value="4">4</option>
            <option value="3">3</option>
            <option value="2">2</option>
            <option value="1">1</option>
          </select>
        </label>
        <label>${fbText("Your message (at least 5 letters)", "ನಿಮ್ಮ ಸಂದೇಶ (ಕನಿಷ್ಠ 5 ಅಕ್ಷರ)")}
          <textarea name="message" rows="4"></textarea>
        </label>
        <p class="auth-msg" id="fbMsg"></p>
        <button class="auth-btn" type="submit">${fbText("Send", "ಕಳುಹಿಸಿ")}</button>
      </form>
    </div>

    ${admin ? `
      <h3 class="fb-title">${fbText("Admin tools", "ನಿರ್ವಾಹಕ ಸಾಧನಗಳು")}</h3>
      ${fbStats(announcements, feedback)}

      <h3 class="fb-title">${fbText("Publish an announcement", "ಪ್ರಕಟಣೆ ಪ್ರಕಟಿಸಿ")}</h3>
      <div class="card auth-card">
        <form id="annForm" class="auth-form">
          <label>${fbText("Title", "ಶೀರ್ಷಿಕೆ")}
            <input name="title" required>
          </label>
          <label>${fbText("Message", "ಸಂದೇಶ")}
            <textarea name="message" rows="3" required></textarea>
          </label>
          <button class="auth-btn" type="submit">${fbText("Publish", "ಪ್ರಕಟಿಸಿ")}</button>
        </form>
      </div>

      <h3 class="fb-title">${fbText("Manage feedback", "ಅಭಿಪ್ರಾಯಗಳನ್ನು ನಿರ್ವಹಿಸಿ")}</h3>
      ${fbFeedbackList(feedback)}
    ` : ""}
  `;

  bindFeedbackEvents(admin);
};

function bindFeedbackEvents(admin) {
  // Anyone can send feedback
  document.getElementById("feedbackForm").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const message = String(f.get("message")).trim();
    const msgBox = document.getElementById("fbMsg");

    if (message.length < 5) {
      msgBox.textContent = fbText("Please write at least 5 letters.", "ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 5 ಅಕ್ಷರ ಬರೆಯಿರಿ.");
      msgBox.className = "auth-msg bad";
      return;
    }

    const list = fbLoad(FB_MSG_KEY);
    list.push({
      id: fbNewId(),
      date: new Date().toISOString(),
      name: String(f.get("name")).trim(),
      category: String(f.get("category")),
      rating: String(f.get("rating")),
      message: message,
      reviewed: false
    });
    fbSave(FB_MSG_KEY, list);
    fbNotice = fbText("Thank you! Your feedback has been sent.", "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಕಳುಹಿಸಲಾಗಿದೆ.");
    fbRender();
  };

  // Only admins go on from here
  if (!admin) return;

  document.getElementById("annForm").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const list = fbLoad(FB_ANN_KEY);
    list.push({
      id: fbNewId(),
      date: new Date().toISOString(),
      title: String(f.get("title")).trim(),
      message: String(f.get("message")).trim()
    });
    fbSave(FB_ANN_KEY, list);
    fbNotice = fbText("Announcement published.", "ಪ್ರಕಟಣೆ ಪ್ರಕಟಿಸಲಾಗಿದೆ.");
    fbRender();
  };

  document.querySelectorAll("[data-del-ann]").forEach(btn => {
    btn.onclick = () => {
      if (!confirm(fbText("Delete this announcement?", "ಈ ಪ್ರಕಟಣೆಯನ್ನು ಅಳಿಸಬೇಕೇ?"))) return;
      fbSave(FB_ANN_KEY, fbLoad(FB_ANN_KEY).filter(a => a.id !== btn.dataset.delAnn));
      fbRender();
    };
  });

  document.querySelectorAll("[data-review-msg]").forEach(btn => {
    btn.onclick = () => {
      const list = fbLoad(FB_MSG_KEY).map(f =>
        f.id === btn.dataset.reviewMsg ? { ...f, reviewed: !f.reviewed } : f
      );
      fbSave(FB_MSG_KEY, list);
      fbRender();
    };
  });

  document.querySelectorAll("[data-del-msg]").forEach(btn => {
    btn.onclick = () => {
      if (!confirm(fbText("Delete this feedback?", "ಈ ಅಭಿಪ್ರಾಯವನ್ನು ಅಳಿಸಬೇಕೇ?"))) return;
      fbSave(FB_MSG_KEY, fbLoad(FB_MSG_KEY).filter(f => f.id !== btn.dataset.delMsg));
      fbRender();
    };
  });
}