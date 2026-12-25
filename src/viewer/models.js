import * as THREE from 'three';
import { createMaterials, PULU_CLOTH, puluFold, seeded } from './materials.js';

const TAU = Math.PI * 2;

function shadowed(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function unitSphere() {
  return new THREE.SphereGeometry(1, 32, 24);
}

function addPlinth(turntable, M, { radius = 1.6, top = -2.7, height = 0.26, warm = false, rings = true }) {
  const base = new THREE.Group();
  const mat = warm ? M.plinthWarm : M.plinth;
  const topPlate = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.985, height, 96, 1), mat), false, true);
  topPlate.position.y = top - height / 2;
  base.add(topPlate);
  if (rings) {
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.94, 0.012, 12, 160), M.antiqueGold);
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = top + 0.002;
    base.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.87, 0.006, 10, 160), M.antiqueGold);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = top + 0.003;
    base.add(ring2);
  }
  turntable.add(base);
  return base;
}

/* ══════════════════════════════════════════════════════════════════
   01 · EYE OF KAILASH — turquoise, coral, amber & dzi necklace
══════════════════════════════════════════════════════════════════ */

export function buildNecklace(M) {
  const group = new THREE.Group();
  const turntable = new THREE.Group();
  group.add(turntable);
  const sphere = unitSphere();

  const cx = 0, cy = 0.55, rx = 1.78, ry = 1.86;
  const N = 56;
  const types = {
    goldSpacer: { base: 0.07, sx: 1.15, sy: 0.9, sz: 0.9, mat: 'gold' },
    turquoise: { base: 0.155, sx: 1.05, sy: 0.93, sz: 0.9, mat: 'turquoise' },
    coral: { base: 0.118, sx: 1.0, sy: 1.0, sz: 0.96, mat: 'coral' },
    dzi: { base: 0.146, sx: 1.43, sy: 0.86, sz: 0.86, mat: 'dzi' },
    amber: { base: 0.13, sx: 1.02, sy: 0.93, sz: 0.9, mat: 'amber' },
    silver: { base: 0.09, sx: 1.0, sy: 1.0, sz: 1.0, mat: 'silver' },
    rondelle: { base: 0.118, sx: 0.48, sy: 1.0, sz: 1.0, mat: 'antiqueSilver' },
    goldClasp: { base: 0.115, sx: 1.38, sy: 0.9, sz: 0.9, mat: 'gold' },
  };
  const seq = [
    'goldSpacer', 'turquoise', 'silver', 'coral', 'goldSpacer', 'dzi', 'silver', 'amber',
    'goldSpacer', 'turquoise', 'rondelle', 'coral', 'goldSpacer', 'dzi', 'silver', 'turquoise',
    'goldSpacer', 'amber', 'rondelle', 'coral', 'goldSpacer', 'dzi', 'silver', 'turquoise',
    'coral', 'rondelle', 'amber', 'goldClasp',
  ];
  for (let i = 1; i < N; i++) {
    const k = Math.min(i, N - i);
    const t = (i / N) * TAU;
    const type = types[seq[k - 1]];
    const s = 0.62 + 0.38 * ((1 + Math.cos(t)) / 2);
    const mat = M[type.mat];
    const mesh = shadowed(new THREE.Mesh(sphere, mat));
    mesh.position.set(cx + rx * Math.sin(t), cy - ry * Math.cos(t), 0);
    const b = type.base * s;
    mesh.scale.set(b * type.sx, b * type.sy, b * type.sz);
    const tangent = Math.atan2(ry * Math.sin(t), rx * Math.cos(t));
    mesh.rotation.z = tangent;
    mesh.rotation.y = (i * 1.71) % TAU; // vary which side of a patterned stone faces the viewer
    turntable.add(mesh);
  }

  // ——— pendant: a turquoise cabochon held in a hand-beaded silver lotus frame ———
  const py = cy - ry - 0.33;
  const pendant = new THREE.Group();
  pendant.position.set(0, py, 0.115);
  const back = shadowed(new THREE.Mesh(sphere, M.antiqueSilver));
  back.scale.set(0.41, 0.54, 0.082);
  back.position.z = 0.015;
  pendant.add(back);
  const bezel = shadowed(new THREE.Mesh(new THREE.TorusGeometry(1, 0.09, 24, 128), M.antiqueSilver));
  bezel.scale.set(0.41, 0.54, 0.36);
  bezel.position.z = 0.07;
  pendant.add(bezel);
  // fine gold rope around the stone
  const rope = new THREE.Group();
  const beadGeo = new THREE.SphereGeometry(1, 16, 12);
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * TAU;
    const m = new THREE.Mesh(beadGeo, M.gold);
    const rr = 0.025;
    m.position.set(Math.cos(a) * 0.352, Math.sin(a) * 0.475, 0.11);
    m.scale.setScalar(rr);
    rope.add(m);
  }
  pendant.add(rope);
  const stone = shadowed(new THREE.Mesh(sphere, M.turquoise));
  stone.scale.set(0.335, 0.455, 0.145);
  stone.position.z = 0.12;
  stone.rotation.y = 0.3;
  pendant.add(stone);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(1, 0.027, 16, 100), M.gold);
  inner.scale.set(0.345, 0.465, 0.24);
  inner.position.z = 0.205;
  pendant.add(inner);
  // bail + hand-shaped petals at the shoulders of the pendant
  const bail = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.028, 16, 48), M.gold));
  bail.position.set(0, 0.585, 0.01);
  pendant.add(bail);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const petal = shadowed(new THREE.Mesh(sphere, M.antiqueGold));
      petal.scale.set(0.07, 0.048, 0.038);
      const a = side * (0.6 + j * 0.36);
      petal.position.set(Math.sin(a) * 0.48 * side * side, 0.46 - j * 0.095, 0.06);
      petal.position.x = side * Math.cos(j * 0.42) * (0.47 + j * 0.04);
      petal.rotation.z = side * (0.55 - j * 0.28);
      pendant.add(petal);
    }
  }
  // three blessing drops
  const drops = [
    { x: -0.215, len: 0.17, y: -0.70, r: 0.07, mat: 'turquoise' },
    { x: 0, len: 0.23, y: -0.80, r: 0.088, mat: 'coral' },
    { x: 0.215, len: 0.17, y: -0.70, r: 0.07, mat: 'turquoise' },
  ];
  for (const d of drops) {
    const chain = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, d.len, 10), M.gold));
    chain.position.set(d.x, -0.52 - d.len / 2, 0.035);
    pendant.add(chain);
    const cap = shadowed(new THREE.Mesh(sphere, M.gold));
    cap.position.set(d.x, -0.52 - d.len, 0.035);
    cap.scale.set(0.04, 0.035, 0.04);
    pendant.add(cap);
    const drop = shadowed(new THREE.Mesh(sphere, M[d.mat]));
    drop.position.set(d.x, d.y, 0.045);
    drop.scale.set(d.r * 0.9, d.r * 1.18, d.r * 0.9);
    pendant.add(drop);
    const tip = shadowed(new THREE.Mesh(sphere, M.gold));
    tip.position.set(d.x, d.y + d.r * 1.2, 0.045);
    tip.scale.setScalar(0.026);
    pendant.add(tip);
  }
  turntable.add(pendant);
  addPlinth(turntable, M, { radius: 1.55, top: -2.72 });
  return { group, turntable };
}

/* ══════════════════════════════════════════════════════════════════
   02 · RIPPLES OF YAMDROK — hand-braided three-cord bracelet
══════════════════════════════════════════════════════════════════ */

export function buildBracelet(M) {
  const group = new THREE.Group();
  const turntable = new THREE.Group();
  group.add(turntable);
  const sphere = unitSphere();

  const R = 1.55, cy = 0.28, amp = 0.103, twists = 26;
  const strands = [
    { mat: M.cordRed, phase: 0 },
    { mat: M.cordIvory, phase: TAU / 3 },
    { mat: M.cordGold, phase: (2 * TAU) / 3 },
  ];
  for (const st of strands) {
    const pts = [];
    const count = 520;
    for (let i = 0; i < count; i++) {
      const phi = (i / count) * TAU;
      const psi = twists * phi + st.phase;
      const r = R + amp * Math.cos(psi);
      pts.push(new THREE.Vector3(r * Math.cos(phi), cy + r * Math.sin(phi), amp * Math.sin(psi)));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    const tube = shadowed(new THREE.Mesh(new THREE.TubeGeometry(curve, 720, 0.077, 12, true), st.mat));
    turntable.add(tube);
  }

  // silver beads gathered on the upper arc
  const accent = (phi, radius, mat, sx = 1) => {
    const m = shadowed(new THREE.Mesh(sphere, mat));
    m.position.set(R * Math.cos(phi), cy + R * Math.sin(phi), 0);
    m.scale.set(radius * sx, radius, radius);
    // elongated along the tangent
    m.rotation.z = phi + Math.PI / 2;
    turntable.add(m);
  };
  accent(Math.PI / 2, 0.172, M.silver, 0.9);
  accent(Math.PI / 2 + 0.205, 0.138, M.silver, 0.85);
  accent(Math.PI / 2 - 0.205, 0.138, M.silver, 0.85);
  accent(Math.PI / 2 + 0.375, 0.104, M.gold, 0.8);
  accent(Math.PI / 2 - 0.375, 0.104, M.gold, 0.8);
  // tiny granulation on the central silver bead
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const m = shadowed(new THREE.Mesh(sphere, M.gold));
    m.scale.setScalar(0.023);
    m.position.set(R * Math.cos(Math.PI / 2) + Math.cos(a) * 0.14, cy + R + Math.sin(a) * 0.145, 0.064);
    turntable.add(m);
  }

  // ——— lotus medallion with a turquoise heart ———
  const my = cy - R;
  const med = new THREE.Group();
  med.position.set(0, my, 0.17);
  const disc = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.115, 80), M.antiqueSilver));
  disc.rotation.x = Math.PI / 2;
  med.add(disc);
  const rimFront = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.05, 24, 120), M.gold));
  rimFront.position.z = 0.055;
  med.add(rimFront);
  const rimBack = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 20, 120), M.antiqueGold);
  rimBack.position.z = -0.055;
  med.add(rimBack);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const petal = shadowed(new THREE.Mesh(sphere, i % 2 === 0 ? M.gold : M.antiqueGold));
    petal.scale.set(0.068, 0.13, 0.042);
    petal.position.set(Math.cos(a) * 0.305, Math.sin(a) * 0.305, 0.073);
    petal.rotation.z = a - Math.PI / 2;
    med.add(petal);
  }
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.024, 16, 100), M.gold);
  innerRing.position.z = 0.096;
  med.add(innerRing);
  const heart = shadowed(new THREE.Mesh(sphere, M.turquoise));
  heart.scale.set(0.205, 0.255, 0.108);
  heart.position.z = 0.105;
  heart.rotation.y = 0.45;
  med.add(heart);
  const bezel = new THREE.Group();
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU;
    const m = new THREE.Mesh(sphere, M.gold);
    m.scale.setScalar(0.022);
    m.position.set(Math.cos(a) * 0.225, Math.sin(a) * 0.277, 0.122);
    bezel.add(m);
  }
  med.add(bezel);
  // the dangling turquoise drop
  const link = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.047, 0.016, 12, 32), M.gold));
  link.position.set(0, -0.495, 0.015);
  med.add(link);
  const chain = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.115, 10), M.gold));
  chain.position.set(0, -0.57, 0.015);
  med.add(chain);
  const cap = shadowed(new THREE.Mesh(sphere, M.gold));
  cap.position.set(0, -0.635, 0.015);
  cap.scale.set(0.048, 0.04, 0.048);
  med.add(cap);
  const drop = shadowed(new THREE.Mesh(sphere, M.turquoise));
  drop.position.set(0, -0.742, 0.018);
  drop.scale.set(0.079, 0.106, 0.079);
  med.add(drop);
  const coralDot = shadowed(new THREE.Mesh(sphere, M.coral));
  coralDot.position.set(0, -0.872, 0.018);
  coralDot.scale.set(0.046, 0.052, 0.046);
  med.add(coralDot);
  turntable.add(med);
  addPlinth(turntable, M, { radius: 1.48, top: -2.45 });
  return { group, turntable };
}

/* ══════════════════════════════════════════════════════════════════
   03 · SUNSET PASTURE — handwoven pulu shawl on a bronze rail
══════════════════════════════════════════════════════════════════ */

export function buildPulu(M) {
  const group = new THREE.Group();
  const turntable = new THREE.Group();
  group.add(turntable);
  const { W, Lf, Lb, wrapR, topY, total } = PULU_CLOTH;
  const segU = 150, segV = 300;
  const positions = [], uvs = [], indices = [];
  for (let j = 0; j <= segV; j++) {
    const c = (j / segV) * total;
    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      let x = (u - 0.5) * W;
      let y, z;
      if (c <= Lf) {
        y = topY - Lf + c;
        z = puluFold(u, c);
        // soft, natural flare toward the hem
        x *= 1 + 0.025 * (1 - c / Lf);
      } else if (c <= Lf + Math.PI * wrapR) {
        const theta = (c - Lf) / wrapR;
        y = topY + wrapR * Math.sin(theta);
        z = wrapR * Math.cos(theta);
      } else {
        const d = c - Lf - Math.PI * wrapR;
        y = topY - d;
        z = puluFold(u, c);
      }
      positions.push(x, y, z);
      uvs.push(u, c / total);
    }
  }
  for (let j = 0; j < segV; j++) {
    for (let i = 0; i < segU; i++) {
      const a = j * (segU + 1) + i;
      const b = a + 1;
      const d = a + (segU + 1);
      const e = d + 1;
      indices.push(a, b, d, b, e, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const cloth = shadowed(new THREE.Mesh(geo, M.pulu));
  turntable.add(cloth);

  // the bronze display rail
  const rail = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, W + 0.36, 36), M.bronzeRod));
  rail.rotation.z = Math.PI / 2;
  rail.position.set(0, topY, 0);
  turntable.add(rail);
  for (const side of [-1, 1]) {
    const fin = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.126, 32, 24), M.antiqueGold));
    fin.position.set(side * (W / 2 + 0.18), topY, 0);
    turntable.add(fin);
    const collar = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 16, 40), M.antiqueGold));
    collar.position.set(side * (W / 2 + 0.115), topY, 0);
    collar.rotation.y = Math.PI / 2;
    turntable.add(collar);
  }

  // knotted fringe following the rippled hem
  const rnd = seeded(90210);
  const N = 74;
  const yarnGeo = new THREE.CylinderGeometry(0.0085, 0.0135, 1, 6);
  const knotGeo = new THREE.SphereGeometry(1, 12, 10);
  const mats = [M.fringeEcru, M.fringeGold, M.fringeEcru, M.fringeRed];
  const hemY = topY - Lf;
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N;
    const z = puluFold(u, 0);
    const x = (u - 0.5) * W * 1.025 + (rnd() - 0.5) * 0.008;
    const length = 0.235 + rnd() * 0.095;
    const mat = mats[Math.floor(rnd() * mats.length)];
    const yarn = shadowed(new THREE.Mesh(yarnGeo, mat));
    yarn.position.set(x, hemY - length / 2 + 0.015, z + (rnd() - 0.5) * 0.014);
    yarn.scale.y = length;
    yarn.rotation.z = (rnd() - 0.5) * 0.16;
    yarn.rotation.x = (rnd() - 0.5) * 0.25;
    turntable.add(yarn);
    const knot = shadowed(new THREE.Mesh(knotGeo, mat));
    knot.position.set(x, hemY + 0.022, z);
    knot.scale.set(0.019, 0.015, 0.019);
    turntable.add(knot);
  }
  addPlinth(turntable, M, { radius: 1.68, top: -2.36, warm: true });
  return { group, turntable };
}

/* ══════════════════════════════════════════════════════════════════
   04 · AUSPICIOUS TURNING — chased brass prayer wheel
══════════════════════════════════════════════════════════════════ */

export function buildPrayerWheel(M) {
  const group = new THREE.Group();
  const turntable = new THREE.Group();
  group.add(turntable);
  const sphere = unitSphere();

  // rosewood handle with gilded ferrules
  const handle = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.135, 1.55, 48, 1), M.wood));
  handle.position.y = -1.45;
  turntable.add(handle);
  const ferruleLow = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.162, 0.14, 64), M.antiqueGold));
  ferruleLow.position.y = -2.155;
  turntable.add(ferruleLow);
  const ferruleTop = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.138, 0.1, 64), M.antiqueGold));
  ferruleTop.position.y = -0.70;
  turntable.add(ferruleTop);
  for (const y of [-2.09, -2.22, -0.742, -0.655]) {
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.022, 16, 64), M.gold));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    turntable.add(ring);
  }
  // a subtly raised leather grip
  const grip = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.128, 0.34, 48), new THREE.MeshPhysicalMaterial({ color: 0x211410, roughness: 0.62, metalness: 0, clearcoat: 0.12, clearcoatRoughness: 0.6, envMapIntensity: 0.55 })));
  grip.position.y = -1.42;
  turntable.add(grip);

  // the mantra drum
  const drum = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 1.36, 160, 1, true), M.drum));
  drum.position.y = 0.10;
  turntable.add(drum);
  const capTop = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.89, 0.89, 0.125, 128, 1), M.brightBrass));
  capTop.position.y = 0.833;
  turntable.add(capTop);
  const capBottom = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.89, 0.89, 0.125, 128, 1), M.brightBrass));
  capBottom.position.y = -0.633;
  turntable.add(capBottom);
  for (const y of [0.775, -0.575]) {
    const rim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.872, 0.047, 24, 160), M.gold));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = y;
    turntable.add(rim);
  }
  // granulated borders on the caps
  for (const y of [0.887, -0.687]) {
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU;
      const m = new THREE.Mesh(sphere, M.gold);
      m.scale.setScalar(0.026);
      m.position.set(Math.cos(a) * 0.852, y, Math.sin(a) * 0.852);
      turntable.add(m);
    }
  }
  // turquoise and coral inlays around the upper cap
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + 0.15;
    const isCoral = i % 5 === 2;
    const stone = shadowed(new THREE.Mesh(sphere, isCoral ? M.coral : M.turquoise));
    stone.position.set(Math.cos(a) * 0.892, 0.833, Math.sin(a) * 0.892);
    stone.scale.set(isCoral ? 0.046 : 0.078, isCoral ? 0.044 : 0.052, 0.035);
    stone.rotation.y = Math.PI / 2 - a;
    turntable.add(stone);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.15, 10, 28), M.gold);
    ring.position.copy(stone.position);
    ring.scale.set(isCoral ? 0.052 : 0.085, isCoral ? 0.049 : 0.059, 0.032);
    ring.rotation.y = Math.PI / 2 - a;
    turntable.add(ring);
  }

  // stupa-shaped gilt finial
  const profile = [
    [0.0, 0.0], [0.34, 0.0], [0.43, 0.045], [0.46, 0.1], [0.42, 0.155], [0.33, 0.19], [0.23, 0.23],
    [0.17, 0.29], [0.145, 0.35], [0.16, 0.40], [0.23, 0.48], [0.30, 0.57], [0.325, 0.66],
    [0.30, 0.74], [0.24, 0.80], [0.15, 0.86], [0.105, 0.92], [0.085, 0.99], [0.072, 1.05],
    [0.045, 1.13], [0.02, 1.22], [0.0, 1.30],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const finBaseY = 0.89;
  const finial = shadowed(new THREE.Mesh(new THREE.LatheGeometry(profile, 120), M.finialGold));
  finial.position.y = finBaseY;
  turntable.add(finial);
  const finRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.035, 20, 72), M.gold));
  finRing.rotation.x = Math.PI / 2;
  finRing.position.y = finBaseY + 0.56;
  turntable.add(finRing);
  // lotus petals around the foot of the finial
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU;
    const petal = shadowed(new THREE.Mesh(sphere, M.gold));
    petal.scale.set(0.07, 0.105, 0.045);
    petal.position.set(Math.cos(a) * 0.36, finBaseY + 0.075, Math.sin(a) * 0.36);
    petal.rotation.y = -a;
    petal.rotation.z = 0.55;
    turntable.add(petal);
  }
  // the turquoise jewel set into the finial's heart
  const jewel = shadowed(new THREE.Mesh(sphere, M.turquoise));
  jewel.position.set(0, finBaseY + 0.625, 0.302);
  jewel.scale.set(0.078, 0.106, 0.045);
  jewel.rotation.y = 0.2;
  turntable.add(jewel);
  const jewelBezel = new THREE.Mesh(new THREE.TorusGeometry(1, 0.19, 16, 48), M.gold);
  jewelBezel.position.set(0, finBaseY + 0.625, 0.30);
  jewelBezel.scale.set(0.086, 0.116, 0.05);
  turntable.add(jewelBezel);
  const topJewel = shadowed(new THREE.Mesh(sphere, M.coral));
  topJewel.position.set(0, finBaseY + 1.305, 0);
  topJewel.scale.set(0.05, 0.062, 0.05);
  turntable.add(topJewel);
  addPlinth(turntable, M, { radius: 1.12, top: -2.225, warm: true });
  return { group, turntable };
}

export function buildProduct(key) {
  const M = createMaterials();
  const builders = { necklace: buildNecklace, bracelet: buildBracelet, pulu: buildPulu, prayerwheel: buildPrayerWheel };
  const built = (builders[key] || buildNecklace)(M);
  built.materials = M;
  return built;
}
