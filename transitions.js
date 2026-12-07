// js/transitions.js
// 3D page transition: the current section turns away, then the new one turns in.

(function () {
  const OUT_MS = 320;       // time for the old section to turn away
  const IN_MS = 650;        // time for the new section to turn in
  const FALLBACK_MS = 700;  // if the new section does not appear, turn it in anyway

  let busy = false;         // true while a transition is running
  let outAnim = null;       // the turn-away animation
  let fallbackTimer = null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getApp() {
    return document.getElementById("app");
  }

  // The old section turns away and stays hidden until the new one is ready
  function turnOut(el) {
    return new Promise(resolve => {
      if (!el || reduceMotion || !el.animate) return resolve();
      outAnim = el.animate(
        [
          { opacity: 1, transform: "perspective(1400px) rotateY(0deg) translateX(0) scale(1)" },
          { opacity: 0, transform: "perspective(1400px) rotateY(-14deg) translateX(-50px) scale(0.96)" }
        ],
        { duration: OUT_MS, easing: "ease-in", fill: "forwards" }
      );
      outAnim.onfinish = resolve;
      outAnim.oncancel = resolve;
    });
  }

  // The new section turns in from the right
  function turnIn() {
    clearTimeout(fallbackTimer);
    const el = getApp();

    if (outAnim) {
      outAnim.cancel();
      outAnim = null;
    }

    if (el && !reduceMotion && el.animate) {
      el.animate(
        [
          { opacity: 0, transform: "perspective(1400px) rotateY(16deg) translateX(60px) scale(0.96)" },
          { opacity: 1, transform: "perspective(1400px) rotateY(0deg) translateX(0) scale(1)" }
        ],
        { duration: IN_MS, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
      );
      console.log("Transition: turn in");
    }

    window.scrollTo(0, 0);
    busy = false;
  }

  // Clicking a link that points to a section (menu, home tiles, buttons)
  document.addEventListener("click", (e) => {
    const link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    // Take control of this click, so the transition runs before the change
    e.preventDefault();
    e.stopImmediatePropagation();

    if (busy || hash === location.hash) return;
    busy = true;
    console.log("Transition: turn out");

    const el = getApp();
    turnOut(el).then(() => {
      location.hash = hash; // fires hashchange, and the router redraws
      fallbackTimer = setTimeout(turnIn, FALLBACK_MS);
    });
  }, true);

  // Runs for every section change, including the Back button
  window.addEventListener("hashchange", () => {
    setTimeout(turnIn, 30); // short wait so the router draws the new section first
  });

  console.log("Page transitions ready (version 2)");
})();