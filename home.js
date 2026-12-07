// =====================================================
// home.js: Home page (section 1)
// Search covers jobs, courses, schemes, training and sections.
// Results appear as you type and when you press Enter.
// =====================================================

// Small helper: English or Kannada text depending on the language
function msg(en, kn) {
  return currentLang === "kn" ? kn : en;
}

// ----- Flip card: front shows short info, back shows full info -----
function card(item, animate = true) {
  const entries = Object.entries(item)
    .filter(([key]) => key !== "title" && key !== "section");

  const line = ([key, value]) => `<p><b>${LABELS[key] || key}:</b> ${value}</p>`;
  const front = entries.slice(0, 2).map(line).join("");
  const back = entries.map(line).join("");

  const button = item.section
    ? `<a class="small-btn" href="#${item.section}">${t("viewSection")}</a>`
    : "";

  const hint = msg("Click to see details", "ವಿವರ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ");
  const classes = animate ? "flip tilt reveal" : "flip tilt";

  return `
    <div class="${classes}" onclick="this.classList.toggle('is-flipped')">
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <h3>${item.title}</h3>
          ${front}
          <span class="hint">${hint}</span>
        </div>
        <div class="flip-face flip-back">
          <h3>${item.title}</h3>
          ${back}
          ${button}
        </div>
      </div>
    </div>`;
}

// ----- Search -----
// Every word typed must appear somewhere in the item (case does not matter).
// Example: "organic farm" finds "Organic Farming".
function runSearch(rawQuery) {
  const box = document.getElementById("searchResults");
  const words = rawQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    box.innerHTML = `<p style="color:#fff">${msg(
      "Type a course, scheme, job or topic to search.",
      "ಹುಡುಕಲು ಕೋರ್ಸ್, ಯೋಜನೆ, ಉದ್ಯೋಗ ಅಥವಾ ವಿಷಯ ಬರೆಯಿರಿ."
    )}</p>`;
    return;
  }

  const matches = text => {
    const lower = text.toLowerCase();
    return words.every(word => lower.includes(word));
  };

  // Search the text of every field except the 'section' link
  const items = [...DATA.jobs, ...DATA.courses, ...DATA.schemes, ...DATA.featured]
    .filter(item => {
      const text = Object.entries(item)
        .filter(([key]) => key !== "section")
        .map(([, value]) => value)
        .join(" ");
      return matches(text);
    });

  // Search the menu section names (English and Kannada)
  const sections = SECTIONS.filter(s =>
    s.id !== "home" && matches(s.en + " " + s.kn));

  const total = items.length + sections.length;

  if (total === 0) {
    box.innerHTML = `<p style="color:#fff">${t("noResults")}</p>`;
    return;
  }

  let html = `<p style="color:#fff;margin-bottom:10px">${total} ${msg("result(s) found", "ಫಲಿತಾಂಶ ಸಿಕ್ಕಿದೆ")}</p>`;

  if (sections.length > 0) {
    html += `<div class="grid">${sections.map(s => `
      <a class="card tilt" href="#${s.id}">
        <h3>${s.icon} ${sectionName(s)}</h3>
        <p>${t("viewSection")}</p>
      </a>`).join("")}</div>`;
  }

  if (items.length > 0) {
    html += `<div class="grid" style="margin-top:14px">${items.map(item => card(item, false)).join("")}</div>`;
  }

  box.innerHTML = html;
}

// ----- Home page -----
SECTION_RENDERERS.home = function (view) {
  const isKn = currentLang === "kn";

  view.innerHTML = `
    <section class="hero reveal">
      <div class="logo-float">🎓</div>
      <div class="hero-text">
        <p>${t("welcome")}</p>
        <h1>${isKn ? SITE.nameKn : SITE.name}</h1>
        <p class="motto">${isKn ? SITE.mottoKn : SITE.motto}</p>
        <p>${t("welcomeText")}</p>
        <form id="searchForm" class="search">
          <input id="searchInput" type="search" placeholder="${t("searchPlaceholder")}" autocomplete="off" />
          <button class="btn" type="submit">${t("searchBtn")}</button>
        </form>
        <div id="searchResults"></div>
      </div>
    </section>

    <h2 class="reveal">${t("quick")}</h2>
    <div class="grid">
      ${SECTIONS.filter(s => s.id !== "home").map(s => `
        <a class="card tilt quick reveal" href="#${s.id}">
          <div class="icon">${s.icon}</div>
          <h3>${sectionName(s)}</h3>
        </a>`).join("")}
    </div>

    <h2 class="reveal">${t("latestJobs")}</h2>
    <div class="grid">${DATA.jobs.map(item => card(item)).join("")}</div>

    <h2 class="reveal">${t("popularCourses")}</h2>
    <div class="grid">${DATA.courses.map(item => card(item)).join("")}</div>

    <h2 class="reveal">${t("schemes")}</h2>
    <div class="grid">${DATA.schemes.map(item => card(item)).join("")}</div>

    <h2 class="reveal">${t("featured")}</h2>
    <div class="grid">${DATA.featured.map(item => card(item)).join("")}</div>
  `;

  // Search: runs while you type and when you press Enter or the Search button
  const input = document.getElementById("searchInput");
  input.addEventListener("input", () => runSearch(input.value));
  document.getElementById("searchForm").addEventListener("submit", e => {
    e.preventDefault();
    runSearch(input.value);
  });

  observeReveal();
};