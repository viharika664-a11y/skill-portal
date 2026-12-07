// js/three-bg.js
// Background: a calm pond. Ripples spread when you move the mouse, click, or tap,
// and small raindrops fall now and then. Dark and light themes both work.

import * as THREE from "three";

const container = document.getElementById("bg3d");
if (container) init();

function init() {
  const MAX_DROPS = 16;
  const pr = Math.min(window.devicePixelRatio || 1, 1.5);

  // Renderer and canvas
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
  container.appendChild(canvas);

  // A flat screen-sized plane. The shader paints the water on it.
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  // Each drop: x, y (screen position), z (time it landed), w (strength). Strength 0 = unused.
  const drops = [];
  for (let i = 0; i < MAX_DROPS; i++) drops.push(new THREE.Vector4(0, 0, -100, 0));

  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uDark: { value: 1 },
    uDrops: { value: drops }
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      void main() {
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec2 uRes;
      uniform float uDark;
      uniform vec4 uDrops[16];

      // Height of the water surface at point p, from all the drops
      float waves(vec2 p) {
        float h = 0.0;
        for (int i = 0; i < 16; i++) {
          vec4 d = uDrops[i];
          float age = uTime - d.z;
          if (d.w > 0.0 && age > 0.0 && age < 7.0) {
            float r = length(p - d.xy);
            float x = r - age * 0.32;                       // ring position, moves outward
            float ring = sin(x * 55.0) * exp(-x * x * 90.0); // one ring of waves
            h += ring * d.w * exp(-age * 0.7);              // fades as it spreads
          }
        }
        return h;
      }

      void main() {
        // Screen position, centred, with the height scaled so circles stay round
        vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

        // Slope of the water surface, found by checking nearby points
        float e = 0.003;
        float hL = waves(p - vec2(e, 0.0));
        float hR = waves(p + vec2(e, 0.0));
        float hD = waves(p - vec2(0.0, e));
        float hU = waves(p + vec2(0.0, e));
        vec2 grad = vec2(hR - hL, hU - hD) / (2.0 * e);
        vec3 n = normalize(vec3(-grad * 0.01, 1.0));

        // Water colours: deep navy in dark mode, clear aqua in light mode
        vec2 uv = gl_FragCoord.xy / uRes;
        vec3 deepDark = mix(vec3(0.02, 0.07, 0.16), vec3(0.04, 0.16, 0.30), uv.y);
        vec3 deepLight = mix(vec3(0.45, 0.78, 0.92), vec3(0.20, 0.55, 0.78), uv.y);
        vec3 base = mix(deepLight, deepDark, uDark);

        // Light from the top-left
        vec3 L = normalize(vec3(-0.35, 0.55, 0.75));
        vec3 V = vec3(0.0, 0.0, 1.0);
        float diff = max(dot(n, L), 0.0);
        vec3 R = reflect(-L, n);
        float spec = pow(max(dot(R, V), 0.0), 80.0);

        float h = waves(p);

        vec3 col = base * (0.75 + 0.5 * diff);
        col += vec3(0.6, 0.85, 1.0) * spec * 0.9;   // shiny highlights on the ripples
        col += vec3(0.5, 0.8, 1.0) * h * 0.04;      // slight glow on the crests

        // Darker edges, so the centre stands out
        float vig = smoothstep(1.3, 0.2, length(p));
        col *= mix(0.85, 1.0, vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

  // Time in seconds since the page opened
  const startTime = performance.now();
  function now() {
    return (performance.now() - startTime) / 1000;
  }

  // Adds a drop at a screen position (CSS pixels)
  let nextSlot = 0;
  function addDrop(clientX, clientY, strength) {
    const sx = (clientX - window.innerWidth / 2) / window.innerHeight;
    const sy = (window.innerHeight / 2 - clientY) / window.innerHeight;
    drops[nextSlot].set(sx, sy, now(), strength);
    nextSlot = (nextSlot + 1) % MAX_DROPS;
  }

  // Moving the mouse makes small ripples
  let lastX = null;
  let lastY = null;
  let lastDropTime = 0;
  window.addEventListener("pointermove", (e) => {
    if (lastX === null) {
      lastX = e.clientX;
      lastY = e.clientY;
      return;
    }
    const t = performance.now();
    const moved = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (moved > 60 && t - lastDropTime > 150) {
      addDrop(e.clientX, e.clientY, 0.35);
      lastX = e.clientX;
      lastY = e.clientY;
      lastDropTime = t;
    }
  });

  // Clicking or tapping makes a bigger ripple
  window.addEventListener("pointerdown", (e) => {
    addDrop(e.clientX, e.clientY, 1.2);
  });

  // Raindrops fall now and then, unless reduced motion is on
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function autoDrop() {
    if (!reduceMotion) {
      addDrop(Math.random() * window.innerWidth, Math.random() * window.innerHeight, 0.6);
    }
    setTimeout(autoDrop, 3000 + Math.random() * 3000);
  }
  autoDrop();

  // Keep the water the right size when the window changes
  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    uniforms.uRes.value.set(canvas.width, canvas.height);
  }
  window.addEventListener("resize", resize);
  resize();

  // A first drop, so the pond is not empty when the page opens
  addDrop(window.innerWidth * 0.5, window.innerHeight * 0.45, 0.8);

  // Draw every frame
  function frame() {
    uniforms.uTime.value = now();
    uniforms.uDark.value = document.body.classList.contains("dark") ? 1 : 0;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  frame();
}