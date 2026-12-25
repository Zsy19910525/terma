import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildProduct } from './models.js';

/* Palette recipes are plain CSS so the product seems to sit inside the page,
   not inside a rectangular widget. */
const P = {
  lagoon: 'radial-gradient(ellipse 75% 62% at 50% 43%, #1e5558 0%, #113438 30%, #081a1d 62%, #040b0d 100%)',
  umber: 'radial-gradient(ellipse 75% 62% at 50% 43%, #57321f 0%, #2e1a11 34%, #160c08 68%, #080503 100%)',
  wine: 'radial-gradient(ellipse 75% 62% at 50% 43%, #4b2234 0%, #2a1420 35%, #130a10 70%, #070408 100%)',
  slate: 'radial-gradient(ellipse 75% 62% at 50% 43%, #2b4352 0%, #192a35 35%, #0b141b 70%, #05080b 100%)',
  forest: 'radial-gradient(ellipse 75% 62% at 50% 43%, #254d3f 0%, #15312b 34%, #0a1a17 68%, #040b09 100%)',
  ember: 'radial-gradient(ellipse 75% 62% at 50% 43%, #603a1e 0%, #352012 33%, #190e08 67%, #090503 100%)',
};

export const PRESETS = {
  necklace: {
    fov: 34, dist: 9.4, target: [0, -0.15, 0], elevation: 4.5, exposure: 1.14, envIntensity: 0.7,
    lights: { key: [0xffd5a6, 2.95, [-3.6, 4.6, 6]], rim: [0x9bd4e3, 3.35, [4.2, 2.7, -3.2]], fill: [0xffe2c4, 0.64, [3, 0.4, 5]] },
    palettes: [P.lagoon, P.umber, P.wine, P.slate],
    poses: [
      { az: -8, el: 0, dist: 1.0, palette: 0 },
      { az: 27, el: 2, dist: 0.98, palette: 1 },
      { az: -32, el: 1, dist: 0.97, palette: 3 },
      { az: 6, el: -3.5, dist: 0.53, target: [0, -1.49, 0], palette: 2 },
      { az: 16, el: 4, dist: 0.68, target: [0, 1.55, 0], palette: 3 },
      { az: -18, el: 2, dist: 0.63, target: [-0.18, -1.05, 0], palette: 1 },
      { az: 52, el: 2, dist: 0.94, palette: 0 },
      { az: 158, el: 3, dist: 0.95, palette: 2 },
      { az: -22, el: 4, dist: 0.78, target: [0, -0.42, 0], palette: 1 },
    ],
  },
  bracelet: {
    fov: 34, dist: 8.15, target: [0, -0.2, 0], elevation: 3.0, exposure: 1.07, envIntensity: 0.62,
    lights: { key: [0xffd1a0, 2.9, [-3.4, 4.4, 6]], rim: [0x92d2e3, 3.0, [4.1, 2.5, -3.4]], fill: [0xffe5cc, 0.62, [2.8, 0.2, 5.2]] },
    palettes: [P.wine, P.umber, P.lagoon, P.slate],
    poses: [
      { az: -6, el: 0, dist: 1.0, palette: 0 },
      { az: 28, el: 2, dist: 0.98, palette: 1 },
      { az: -30, el: 1, dist: 0.97, palette: 3 },
      { az: 5, el: -1.5, dist: 0.49, target: [0, -1.07, 0], palette: 2 },
      { az: 14, el: 4, dist: 0.64, target: [0, 1.68, 0], palette: 1 },
      { az: 58, el: 0, dist: 0.56, target: [-0.5, 0.18, 0], palette: 3 },
      { az: 154, el: 3, dist: 0.95, palette: 0 },
      { az: -20, el: 4, dist: 0.76, target: [0, -0.55, 0], palette: 1 },
      { az: 15, el: 8, dist: 0.9, palette: 0 },
    ],
  },
  pulu: {
    fov: 34, dist: 8.35, target: [0, -0.28, 0], elevation: 1.5, exposure: 0.88, envIntensity: 0.42,
    lights: { key: [0xffe3c2, 2.55, [-3.8, 4.2, 5.6]], rim: [0xffc995, 1.7, [4.2, 2.8, -3.0]], fill: [0xb7d9ff, 1.65, [2.5, 0.2, 5.4]] },
    palettes: [P.umber, P.lagoon, P.wine, P.slate],
    poses: [
      { az: -4, el: 0, dist: 1.0, palette: 0 },
      { az: 24, el: 1, dist: 0.98, palette: 1 },
      { az: -24, el: 2, dist: 0.98, palette: 2 },
      { az: 6, el: 0, dist: 0.52, target: [0, 0.02, 0], palette: 0 },
      { az: -16, el: 8, dist: 0.48, target: [0, 1.56, 0], palette: 1 },
      { az: 10, el: -1, dist: 0.43, target: [0, -1.34, 0], palette: 3 },
      { az: 54, el: 2, dist: 0.94, palette: 0 },
      { az: 152, el: 2, dist: 0.92, palette: 2 },
      { az: -17, el: 3, dist: 0.86, target: [0, -0.2, 0], palette: 1 },
    ],
  },
  prayerwheel: {
    fov: 34, dist: 8.35, target: [0, -0.12, 0], elevation: 3.0, exposure: 1.09, envIntensity: 0.66,
    lights: { key: [0xffd6a2, 2.8, [-3.5, 4.8, 6]], rim: [0x93d3dc, 3.2, [4.1, 3.0, -3.3]], fill: [0xffe4c2, 0.64, [3.0, 0.5, 5.2]] },
    palettes: [P.forest, P.umber, P.wine, P.slate],
    poses: [
      { az: -6, el: 0, dist: 1.0, palette: 0 },
      { az: 28, el: 2, dist: 0.98, palette: 1 },
      { az: -30, el: 1, dist: 0.97, palette: 3 },
      { az: 7, el: 0, dist: 0.45, target: [0, 0.24, 0], palette: 1 },
      { az: -15, el: 6, dist: 0.45, target: [0, 1.67, 0], palette: 0 },
      { az: 12, el: 0, dist: 0.52, target: [0, -1.31, 0], palette: 2 },
      { az: 58, el: 2, dist: 0.94, palette: 3 },
      { az: 158, el: 3, dist: 0.95, palette: 1 },
      { az: -22, el: 5, dist: 0.8, target: [0, 0.04, 0], palette: 1 },
    ],
  },
};

const DEG = Math.PI / 180;

function makeVeil() {
  const veil = document.createElement('div');
  veil.className = 'terma-viewer__veil';
  veil.style.cssText = [
    'position:absolute', 'inset:0', 'pointer-events:none', 'z-index:1',
    'background:radial-gradient(ellipse 74% 66% at 50% 44%, rgba(0,0,0,0) 38%, rgba(0,0,0,.18) 68%, rgba(0,0,0,.54) 100%),linear-gradient(180deg,rgba(255,238,208,.05) 0%,rgba(255,255,255,0) 26%,rgba(0,0,0,.12) 100%)',
  ].join(';');
  return veil;
}

const MODEL_KEYS = { "necklace-01": "necklace", "bracelet-01": "bracelet", "pulu-01": "pulu", "craft-01": "prayerwheel" };

export async function mount(container, productKey, options = {}) {
  const modelKey = MODEL_KEYS[productKey] || productKey;
  const preset = PRESETS[modelKey] || PRESETS.necklace;
  const isStatic = options.mode === 'static';
  try {
    await document.fonts.load('600 100px "Noto Serif Tibetan"');
    await document.fonts.ready;
  } catch (e) { /* fall back gracefully to serif */ }

  if (window.getComputedStyle(container).position === 'static') container.style.position = 'relative';
  container.style.overflow = 'hidden';
  container.style.isolation = 'isolate';
  const renderer = new THREE.WebGLRenderer({
    antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = preset.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.className = 'terma-viewer__canvas';
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;';
  container.appendChild(renderer.domElement);
  const veil = makeVeil();
  container.appendChild(veil);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envRT = pmrem.fromScene(envScene, 0.04, 0.1, 100);
  scene.environment = envRT.texture;
  scene.environmentIntensity = preset.envIntensity;
  pmrem.dispose();
  envScene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.material) o.material.dispose(); } });

  const hemi = new THREE.HemisphereLight(0xffe6cb, 0x0b1114, 0.36);
  scene.add(hemi);
  const [keyColor, keyInt, keyPos] = preset.lights.key;
  const key = new THREE.DirectionalLight(keyColor, keyInt);
  key.position.set(...keyPos);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -4.2; key.shadow.camera.right = 4.2;
  key.shadow.camera.top = 4.4; key.shadow.camera.bottom = -4.4;
  key.shadow.camera.near = 0.5; key.shadow.camera.far = 24;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.018;
  key.shadow.radius = 4;
  scene.add(key);
  const [rimColor, rimInt, rimPos] = preset.lights.rim;
  const rim = new THREE.DirectionalLight(rimColor, rimInt);
  rim.position.set(...rimPos);
  scene.add(rim);
  const [fillColor, fillInt, fillPos] = preset.lights.fill;
  const fill = new THREE.DirectionalLight(fillColor, fillInt);
  fill.position.set(...fillPos);
  scene.add(fill);

  const built = buildProduct(modelKey);
  scene.add(built.group);
  const camera = new THREE.PerspectiveCamera(preset.fov, 0.8, 0.1, 100);
  const baseTarget = new THREE.Vector3(...preset.target);
  const state = { pose: preset.poses[0], az: preset.poses[0].az, el: preset.elevation + (preset.poses[0].el || 0), auto: false, dragging: false, lastX: 0, lastY: 0, lastTime: 0, resumeTimer: null, disposed: false, raf: 0 };

  function applyPose(pose) {
    const p = typeof pose === 'number' ? preset.poses[pose] || preset.poses[0] : { ...preset.poses[0], ...pose };
    state.pose = p;
    state.az = p.az;
    state.el = preset.elevation + (p.el || 0);
    built.turntable.rotation.y = p.az * DEG;
    const dist = preset.dist * (p.dist || 1);
    const delta = p.target || [0, 0, 0];
    const t = baseTarget.clone().add(new THREE.Vector3(...delta));
    camera.position.set(t.x, t.y + Math.sin(state.el * DEG) * dist, Math.cos(state.el * DEG) * dist);
    camera.lookAt(t);
    camera.updateProjectionMatrix();
    const bg = preset.palettes[p.palette ?? 0] || preset.palettes[0];
    container.style.background = bg;
    renderer.render(scene, camera);
  }

  function resize() {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(isStatic ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  applyPose(options.pose ?? 0);
  resize();
  const ro = new ResizeObserver(() => { if (!state.disposed) { resize(); } });
  ro.observe(container);

  function tick(now) {
    if (state.disposed) return;
    const dt = Math.min(0.05, (now - (state.lastTime || now)) / 1000);
    state.lastTime = now;
    if (state.auto && !state.dragging) {
      state.az += 13.5 * dt;
      built.turntable.rotation.y = state.az * DEG;
      renderer.render(scene, camera);
    }
    state.raf = requestAnimationFrame(tick);
  }

  const onDown = (e) => {
    if (isStatic) return;
    state.dragging = true;
    state.lastX = e.clientX; state.lastY = e.clientY;
    if (state.resumeTimer) { clearTimeout(state.resumeTimer); state.resumeTimer = null; }
    renderer.domElement.setPointerCapture?.(e.pointerId);
    renderer.domElement.style.cursor = 'grabbing';
  };
  const onMove = (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX, dy = e.clientY - state.lastY;
    state.lastX = e.clientX; state.lastY = e.clientY;
    state.az += dx * 0.42;
    state.el = Math.max(-14, Math.min(30, state.el - dy * 0.16));
    built.turntable.rotation.y = state.az * DEG;
    const p = state.pose;
    const dist = preset.dist * (p.dist || 1);
    const delta = p.target || [0, 0, 0];
    const t = baseTarget.clone().add(new THREE.Vector3(...delta));
    camera.position.set(t.x, t.y + Math.sin(state.el * DEG) * dist, Math.cos(state.el * DEG) * dist);
    camera.lookAt(t);
    renderer.render(scene, camera);
  };
  const onUp = (e) => {
    if (!state.dragging) return;
    state.dragging = false;
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.releasePointerCapture?.(e.pointerId);
    if (state.auto) {
      state.resumeTimer = setTimeout(() => { state.resumeTimer = null; }, 1600);
    }
  };
  const onWheel = (e) => {
    if (isStatic) return;
    e.preventDefault();
    const p = state.pose;
    const current = p._zoom ?? 1;
    const next = Math.max(0.68, Math.min(1.22, current * Math.exp(e.deltaY * 0.001)));
    const np = { ...p, dist: (p.dist || 1) * (next / current), _zoom: next };
    state.pose = np;
    const dist = preset.dist * np.dist;
    const delta = np.target || [0, 0, 0];
    const t = baseTarget.clone().add(new THREE.Vector3(...delta));
    camera.position.set(t.x, t.y + Math.sin(state.el * DEG) * dist, Math.cos(state.el * DEG) * dist);
    camera.lookAt(t);
    renderer.render(scene, camera);
  };
  if (!isStatic) {
    const c = renderer.domElement;
    c.style.cursor = 'grab';
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', onMove);
    c.addEventListener('pointerup', onUp);
    c.addEventListener('pointercancel', onUp);
    c.addEventListener('wheel', onWheel, { passive: false });
    state.raf = requestAnimationFrame(tick);
  }

  return {
    setPose(pose) { applyPose(pose); },
    setAuto(v) {
      state.auto = !!v;
      if (state.auto && !state.lastTime) state.lastTime = performance.now();
    },
    reset() { applyPose(0); state.auto = true; state.lastTime = performance.now(); },
    resize,
    dispose() {
      state.disposed = true;
      cancelAnimationFrame(state.raf);
      if (state.resumeTimer) clearTimeout(state.resumeTimer);
      ro.disconnect();
      const c = renderer.domElement;
      c.removeEventListener('pointerdown', onDown); c.removeEventListener('pointermove', onMove);
      c.removeEventListener('pointerup', onUp); c.removeEventListener('pointercancel', onUp);
      c.removeEventListener('wheel', onWheel);
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry?.dispose?.();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            if (!m) continue;
            for (const k of ['map', 'bumpMap', 'roughnessMap', 'normalMap', 'metalnessMap']) { if (m[k]?.dispose) m[k].dispose(); }
            m.dispose?.();
          }
        }
      });
      envRT.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
      c.remove(); veil.remove();
    },
  };
}

export { THREE };
