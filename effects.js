// js/effects.js
// Text effects: letters turn in with 3D, the hero title waves,
// headings tilt with the mouse, and numbers count up.

(function () {
  const TEXT_SELECTOR = "h1, .section-head h2";

  // Splits a word into characters. Kannada letters stay together.
  function fxChars(word) {
    if (window.Intl && Intl.Segmenter) {
      const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
      return Array.from(seg.segment(word), s => s.segment);
    }
    return Array.from(word);
  }

  // Replaces the heading text with one span per letter, grouped by word
  function fxSplit(el) {
    const text = el.textContent.trim();
    el.textContent = "";
    el.classList.add("fx-split");
    el.setAttribute("aria-label", text);

    let n = 0;
    const words = text.split(/\s+/);
    words.forEach((word, wi) => {
      const w = document.createElement("span");
      w.className = "fx-word";
      w.setAttribute("aria-hidden", "true");

      fxChars(word).forEach(ch => {
        const s = document.createElement("span");
        s.className = "fx-letter";
        s.style.setProperty("--i", n++);
        s.textContent = ch;
        w.appendChild(s);
      });

      el.appendChild(w);
      if (wi < words.length - 1) {
        el.appendChild(document.createTextNode(" "));
        n++;
      }
    });
  }

  // Makes the heading tilt when the mouse moves over it
  function fxTiltSetup(el) {
    el.classList.add("fx-tilt");
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  }

  // Counts a number up from 0 (for example, the admin statistics)
  function fxCount(el) {
    const text = el.textContent.trim();
    if (!/^\d+(\.\d+)?$/.test(text)) return;

    const target = parseFloat(text);
    const decimals = text.includes(".") ? text.split(".")[1].length : 0;
    const start = performance.now();
    const dur = 900;

    el.classList.add("fx-count");
    el.textContent = (0).toFixed(decimals);

    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (p < 1) {
        el.textContent = (target * eased).toFixed(decimals);
        requestAnimationFrame(step);
      } else {
        el.textContent = text;
        el.classList.remove("fx-count");
      }
    }
    requestAnimationFrame(step);
  }

  // Mouse tilt for headings. Skipped on touch screens.
  document.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const el = e.target.closest ? e.target.closest(".fx-tilt") : null;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform =
      `rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg)`;
  });

  // Finds new headings and numbers on the page and animates them once
  function runTextFx(root) {
    root.querySelectorAll(TEXT_SELECTOR).forEach(el => {
      if (el.dataset.fx) return;
      el.dataset.fx = "1";

      if (el.tagName === "H1") el.classList.add("fx-hero");
      if (el.children.length === 0 && el.textContent.trim() !== "") {
        fxSplit(el);
      }
      fxTiltSetup(el);
    });

    root.querySelectorAll(".fb-stat strong").forEach(el => {
      if (el.dataset.fx) return;
      el.dataset.fx = "1";
      fxCount(el);
    });
  }

  function init() {
    runTextFx(document.body);

    // Sections are drawn again on every click, so watch for new content
    const observer = new MutationObserver((mutations) => {
      // Ignore the changes made by the counting animation itself
      const relevant = mutations.some(m =>
        !(m.target.classList && m.target.classList.contains("fx-count"))
      );
      if (relevant) runTextFx(document.body);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();