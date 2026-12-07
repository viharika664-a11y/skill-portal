// js/thumbs.js
// Shows a photo for each course or section card.
// If the photo file is missing, a coloured tile with an emoji is shown instead.

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const THUMB_COLORS = [
  ["#667eea", "#764ba2"],
  ["#f093fb", "#f5576c"],
  ["#4facfe", "#00c6c6"],
  ["#43e97b", "#38a169"],
  ["#fa709a", "#fee140"],
  ["#30cfd0", "#330867"]
];

function thumbColors(text) {
  let h = 0;
  for (const ch of String(text)) {
    h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return THUMB_COLORS[h % THUMB_COLORS.length];
}

// Builds the picture box. src = image path, alt = name, emoji = fallback icon
function thumbHTML(src, alt, emoji) {
  const [c1, c2] = thumbColors(alt);
  return `
    <div class="thumb" style="--c1:${c1};--c2:${c2}">
      <span class="thumb-emoji">${emoji || "📘"}</span>
      <img src="${src}" alt="${esc(alt)}" loading="lazy"
        onload="this.parentNode.classList.add('has-img')"
        onerror="this.remove()">
    </div>`;
}

// Section tile for the home page and quick links
function sectionTile(sec) {
  const name = sectionName(sec);
  return `
    <a class="card tilt reveal course-link section-tile" href="#${sec.id}">
      ${thumbHTML(`images/sections/${sec.id}.jpg`, name, sec.icon)}
      <div class="course-body"><h3>${name}</h3></div>
    </a>`;
}