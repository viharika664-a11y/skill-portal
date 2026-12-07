// js/sections/register.js
// Section 2: Registration & Login
// Accounts are saved in the browser (localStorage). This is a local demo only.

const AUTH_USERS_KEY = "sp_users";
const AUTH_SESSION_KEY = "sp_session";
const ADMIN_CODE = "portal-admin"; // Admins must type this code when they register

function authBi(en, kn) {
  return localStorage.getItem("lang") === "kn" ? kn : en;
}

function escAuth(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function authGetUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function authSaveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function authGetSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
  } catch (e) {
    return null;
  }
}

function authSaveSession(user) {
  localStorage.setItem(
    AUTH_SESSION_KEY,
    JSON.stringify({ name: user.name, email: user.email, role: user.role })
  );
}

function authLogout() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

// Other sections (dashboards) can use this to know who is logged in
window.SP_Auth = {
  getUsers: authGetUsers,
  getSession: authGetSession,
  logout: authLogout
};

// Draws the register/login box. mode is "register" or "login"
function drawAuth(box, mode) {
  const session = authGetSession();

  // Already logged in: show a welcome card instead of the form
  if (session) {
    const isAdmin = session.role === "admin";
    box.innerHTML = `
      <div class="card auth-card reveal">
        <h3>${authBi("Welcome", "ಸ್ವಾಗತ")}, ${escAuth(session.name)}</h3>
        <p>${authBi("Role", "ಪಾತ್ರ")}: <strong>${
          isAdmin ? authBi("Admin", "ನಿರ್ವಾಹಕ") : authBi("Student", "ವಿದ್ಯಾರ್ಥಿ")
        }</strong></p>
        <p>${authBi("You are logged in.", "ನೀವು ಲಾಗಿನ್ ಆಗಿದ್ದೀರಿ.")}</p>
        <div class="auth-actions">
          <a class="auth-btn" href="${isAdmin ? "#admin" : "#dashboard"}">${authBi(
            "Go to my dashboard",
            "ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ"
          )}</a>
          <button class="auth-btn ghost" id="logoutBtn">${authBi("Log out", "ಲಾಗ್ ಔಟ್")}</button>
        </div>
      </div>`;

    document.getElementById("logoutBtn").onclick = () => {
      authLogout();
      drawAuth(box, "login");
    };
    return;
  }

  // Not logged in: show the form
  const isRegister = mode === "register";

  box.innerHTML = `
    <div class="card auth-card reveal">
      <div class="auth-tabs">
        <button type="button" class="auth-tab ${isRegister ? "active" : ""}" data-mode="register">${authBi(
          "Register",
          "ನೋಂದಣಿ"
        )}</button>
        <button type="button" class="auth-tab ${!isRegister ? "active" : ""}" data-mode="login">${authBi(
          "Log in",
          "ಲಾಗಿನ್"
        )}</button>
      </div>

      <form id="authForm" class="auth-form">
        ${
          isRegister
            ? `
          <label>${authBi("Full name", "ಪೂರ್ಣ ಹೆಸರು")}
            <input name="name" required>
          </label>
          <label>${authBi("Phone (optional)", "ಫೋನ್ (ಐಚ್ಛಿಕ)")}
            <input name="phone" type="tel">
          </label>
          <label>${authBi("I am a", "ನಾನು ಒಬ್ಬ")}
            <select name="role" id="roleSelect">
              <option value="student">${authBi("Student / Job seeker", "ವಿದ್ಯಾರ್ಥಿ / ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿ")}</option>
              <option value="admin">${authBi("Admin (portal staff)", "ನಿರ್ವಾಹಕ (ಪೋರ್ಟಲ್ ಸಿಬ್ಬಂದಿ)")}</option>
            </select>
          </label>
          <label id="adminCodeBox" style="display:none">${authBi(
            "Admin code (ask the portal owner)",
            "ನಿರ್ವಾಹಕ ಕೋಡ್ (ಪೋರ್ಟಲ್ ಮಾಲೀಕರನ್ನು ಕೇಳಿ)"
          )}
            <input name="adminCode">
          </label>`
            : ""
        }
        <label>${authBi("Email", "ಇಮೇಲ್")}
          <input name="email" type="email" required>
        </label>
        <label>${authBi("Password (at least 6 characters)", "ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 6 ಅಕ್ಷರ)")}
          <input name="password" type="password" required minlength="6">
        </label>
        ${
          isRegister
            ? `
          <label>${authBi("Confirm password", "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ")}
            <input name="confirm" type="password" required>
          </label>`
            : ""
        }
        <p class="auth-msg" id="authMsg"></p>
        <button class="auth-btn" type="submit">${
          isRegister ? authBi("Create account", "ಖಾತೆ ರಚಿಸಿ") : authBi("Log in", "ಲಾಗಿನ್")
        }</button>
      </form>
    </div>`;

  // Tab buttons switch between register and login
  box.querySelectorAll(".auth-tab").forEach(btn => {
    btn.onclick = () => drawAuth(box, btn.dataset.mode);
  });

  // Show the admin code box only when "Admin" is chosen
  if (isRegister) {
    const roleSelect = document.getElementById("roleSelect");
    const codeBox = document.getElementById("adminCodeBox");
    roleSelect.onchange = () => {
      codeBox.style.display = roleSelect.value === "admin" ? "block" : "none";
    };
  }

  const form = document.getElementById("authForm");
  const msg = document.getElementById("authMsg");

  function showMsg(text, ok) {
    msg.textContent = text;
    msg.className = "auth-msg " + (ok ? "ok" : "bad");
  }

  form.onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const email = String(f.get("email")).trim().toLowerCase();
    const password = String(f.get("password"));
    const users = authGetUsers();

    if (isRegister) {
      const name = String(f.get("name")).trim();
      const phone = String(f.get("phone") || "").trim();
      const role = String(f.get("role") || "student");
      const adminCode = String(f.get("adminCode") || "").trim();
      const confirm = String(f.get("confirm"));

      if (name === "") {
        return showMsg(authBi("Please type your name.", "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ."), false);
      }
      if (!email.includes("@") || !email.includes(".")) {
        return showMsg(authBi("Please type a valid email.", "ಸರಿಯಾದ ಇಮೇಲ್ ಬರೆಯಿರಿ."), false);
      }
      if (password.length < 6) {
        return showMsg(authBi("Password must be at least 6 characters.", "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರ ಇರಬೇಕು."), false);
      }
      if (password !== confirm) {
        return showMsg(authBi("The two passwords do not match.", "ಎರಡು ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದುತ್ತಿಲ್ಲ."), false);
      }
      if (role === "admin" && adminCode !== ADMIN_CODE) {
        return showMsg(authBi("Wrong admin code.", "ನಿರ್ವಾಹಕ ಕೋಡ್ ತಪ್ಪಾಗಿದೆ."), false);
      }
      if (users.some(u => u.email === email)) {
        return showMsg(authBi("This email is already registered. Please log in.", "ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿತವಾಗಿದೆ. ಲಾಗಿನ್ ಆಗಿ."), false);
      }

      const user = { name, phone, email, password, role };
      users.push(user);
      authSaveUsers(users);
      authSaveSession(user);
      drawAuth(box, "register"); // redraws as the welcome card
      return;
    }

    // Login
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return showMsg(authBi("Email or password is wrong.", "ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ."), false);
    }
    authSaveSession(user);
    drawAuth(box, "login"); // redraws as the welcome card
  };
}

SECTION_RENDERERS.register = function (view) {
  const sec = SECTIONS.find(s => s.id === "register");
  view.innerHTML = `
    <div class="section-head reveal">
      <h2>${sec ? sectionName(sec) : ""}</h2>
      <p>${authBi(
        "Create an account or log in. Your details are saved in this browser only.",
        "ಖಾತೆ ರಚಿಸಿ ಅಥವಾ ಲಾಗಿನ್ ಆಗಿ. ನಿಮ್ಮ ವಿವರಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ."
      )}</p>
    </div>
    <div id="authBox"></div>`;

  drawAuth(document.getElementById("authBox"), "register");
};