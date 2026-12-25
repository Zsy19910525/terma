import * as THREE from 'three';

/* ------------------------------------------------------------------
   TERMA · procedural materials
   Every stone, fibre and engraving below is generated in the browser,
   so the product viewer and all nine gallery frames stay self-contained.
------------------------------------------------------------------- */

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function textureFromCanvas(canvas, { srgb = true, wrap = false } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  t.wrapS = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.needsUpdate = true;
  return t;
}

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  return c;
}

/* ---------- mineral textures ---------- */

function turquoiseCanvas() {
  return makeCanvas(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#1a9b96');
    g.addColorStop(0.45, '#36bdb3');
    g.addColorStop(1, '#157d84');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(17);
    for (let i = 0; i < 120; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 12 + rnd() * 70;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      const light = rnd() > 0.45;
      rg.addColorStop(0, light ? 'rgba(155,240,220,.20)' : 'rgba(4,65,74,.22)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // pyrite flecks
    for (let i = 0; i < 480; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(225,200,135,.18)' : 'rgba(8,60,64,.24)';
      ctx.beginPath();
      ctx.ellipse(rnd() * w, rnd() * h, 0.6 + rnd() * 2.2, 0.4 + rnd() * 1.4, rnd() * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    // the dark matrix veins that make turquoise unmistakable
    const vein = (x, y, angle, width, steps, depth) => {
      ctx.strokeStyle = `rgba(37,40,29,${0.34 + rnd() * 0.32})`;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      let px = x, py = y;
      for (let i = 0; i < steps; i++) {
        angle += (rnd() - 0.5) * 1.1;
        px += Math.cos(angle) * (5 + rnd() * 10);
        py += Math.sin(angle) * (5 + rnd() * 10);
        ctx.lineTo(px, py);
        if (depth > 0 && rnd() > 0.83) vein(px, py, angle + (rnd() - 0.5) * 2.4, width * 0.58, Math.floor(steps * 0.42), depth - 1);
      }
      ctx.stroke();
    };
    for (let i = 0; i < 16; i++) vein(rnd() * w, rnd() * h, rnd() * 6.28, 1.1 + rnd() * 2.2, 10 + Math.floor(rnd() * 18), 2);
  });
}

function coralCanvas() {
  return makeCanvas(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#a83a2e');
    g.addColorStop(0.45, '#d96549');
    g.addColorStop(1, '#9f2d2d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(29);
    for (let i = 0; i < 130; i++) {
      const x = rnd() * w, y = rnd() * h, r = 2 + rnd() * 12;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rnd() > 0.4 ? 'rgba(255,190,155,.18)' : 'rgba(100,20,25,.22)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // fine growth striations
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(255,205,175,${0.04 + rnd() * 0.08})`;
      ctx.lineWidth = 0.6 + rnd();
      ctx.beginPath();
      const y = rnd() * h;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 16, w * 0.7, y + (rnd() - 0.5) * 16, w, y + (rnd() - 0.5) * 8);
      ctx.stroke();
    }
  });
}

function amberCanvas() {
  return makeCanvas(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#b45f1e');
    g.addColorStop(0.4, '#e7a648');
    g.addColorStop(0.7, '#ffd487');
    g.addColorStop(1, '#b86623');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(43);
    for (let i = 0; i < 28; i++) {
      ctx.strokeStyle = `rgba(255,226,170,${0.06 + rnd() * 0.12})`;
      ctx.lineWidth = 2 + rnd() * 10;
      ctx.beginPath();
      const y = rnd() * h;
      ctx.moveTo(-20, y);
      ctx.bezierCurveTo(w * 0.25, y - 30 * rnd(), w * 0.55, y + 45 * rnd(), w + 20, y + (rnd() - 0.5) * 30);
      ctx.stroke();
    }
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(90,35,8,${0.05 + rnd() * 0.08})`;
      ctx.beginPath();
      ctx.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 3, 0.8 + rnd() * 2, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function dziCanvas() {
  return makeCanvas(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1d1210');
    g.addColorStop(0.5, '#3a241b');
    g.addColorStop(1, '#1a100f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(67);
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(111,72,46,.09)' : 'rgba(0,0,0,.16)';
      ctx.beginPath();
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 14, 1 + rnd() * 5, rnd() * 3, 0, 6.3);
      ctx.fill();
    }
    // banded "eyed" dzi pattern
    ctx.strokeStyle = '#e6d5af';
    ctx.fillStyle = '#e6d5af';
    for (const y0 of [57, 199]) {
      ctx.lineWidth = 9;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = y0 + Math.sin(x * 0.036 + y0) * 4;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = y0 + (y0 < 100 ? 19 : -19) + Math.sin(x * 0.036 + y0) * 4;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (const cx of [128, 384]) {
      for (const [r, col] of [[57, '#e6d5af'], [46, '#231512'], [37, '#e6d5af'], [25, '#2b1913'], [14, '#ead9b5'], [6, '#281610']]) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, 128, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // little seed dots between the eyes
    for (const cx of [256]) {
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = '#e6d5af';
        ctx.beginPath();
        ctx.arc(cx + (i - 1) * 28, 128 + (i === 1 ? -15 : 12), 5.5, 0, 6.3);
        ctx.fill();
      }
    }
  });
}

function woodCanvas() {
  return makeCanvas(256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#2a160f');
    g.addColorStop(0.45, '#5a3020');
    g.addColorStop(0.65, '#3d2016');
    g.addColorStop(1, '#21110d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(91);
    for (let i = 0; i < 95; i++) {
      const x = rnd() * w;
      ctx.strokeStyle = rnd() > 0.45 ? `rgba(154,90,54,${0.05 + rnd() * 0.15})` : `rgba(18,8,5,${0.1 + rnd() * 0.2})`;
      ctx.lineWidth = 0.6 + rnd() * 2.2;
      ctx.beginPath();
      ctx.moveTo(x, -10);
      ctx.bezierCurveTo(x + (rnd() - 0.5) * 22, h * 0.3, x + (rnd() - 0.5) * 26, h * 0.65, x + (rnd() - 0.5) * 14, h + 10);
      ctx.stroke();
    }
  });
}

/* ---------- prayer-wheel engraving ---------- */

function engravingCanvases() {
  const W = 2048, H = 768;
  const color = makeCanvas(W, H, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#a7793e');
    g.addColorStop(0.12, '#d6aa67');
    g.addColorStop(0.5, '#e6bd7b');
    g.addColorStop(0.88, '#c29150');
    g.addColorStop(1, '#8d642f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // warm patina in the recessed bands
    const shade = (y0, y1, col) => { ctx.fillStyle = col; ctx.fillRect(0, y0, w, y1 - y0); };
    shade(0, 92, 'rgba(80,46,16,.32)');
    shade(h - 92, h, 'rgba(80,46,16,.32)');

    const ink = 'rgba(64,36,10,.86)';
    const bright = 'rgba(255,230,174,.55)';
    ctx.lineCap = 'round';

    // engraved rails
    for (const [y, width, col] of [[84, 6, ink], [96, 2.5, bright], [672, 6, ink], [660, 2.5, bright], [126, 3, ink], [632, 3, ink]]) {
      ctx.strokeStyle = col; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // endless-knot / filigree bands along the rims
    for (const baseY of [46, h - 46]) {
      for (let i = 0; i < 32; i++) {
        const cx = i * 64 + 32;
        ctx.strokeStyle = ink; ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.ellipse(cx - 14, baseY, 16, 11, Math.PI / 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx + 14, baseY, 16, 11, -Math.PI / 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = ink;
        ctx.beginPath(); ctx.arc(cx, baseY, 5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // scalloped lotus-petal row under the rail
    for (const baseY of [154, h - 154]) {
      const dir = baseY < h / 2 ? 1 : -1;
      for (let i = 0; i < 32; i++) {
        const cx = i * 64 + 32;
        ctx.strokeStyle = 'rgba(73,42,12,.55)'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 30, baseY);
        ctx.quadraticCurveTo(cx - 20, baseY + dir * 42, cx, baseY + dir * 56);
        ctx.quadraticCurveTo(cx + 20, baseY + dir * 42, cx + 30, baseY);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,230,174,.42)';
        ctx.beginPath(); ctx.arc(cx, baseY + dir * 25, 4.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // the mantra: Om Mani Padme Hum, repeated around the drum
    const mantra = 'ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ།';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink;
    let size = 142;
    ctx.font = `600 ${size}px "Noto Serif Tibetan", "Microsoft Himalaya", serif`;
    const maxW = 448;
    while (ctx.measureText(mantra).width > maxW && size > 40) {
      size -= 2;
      ctx.font = `600 ${size}px "Noto Serif Tibetan", "Microsoft Himalaya", serif`;
    }
    for (let i = 0; i < 4; i++) {
      const cx = i * 512 + 256;
      ctx.fillStyle = 'rgba(55,30,8,.2)';
      ctx.fillText(mantra, cx + 2.5, 400 + 3);
      ctx.fillStyle = ink;
      ctx.fillText(mantra, cx, 400);
      // small jewel separators between mantra rounds
      if (i < 3) {
        ctx.fillStyle = 'rgba(70,40,12,.7)';
        ctx.save();
        ctx.translate(cx + 256, 400);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-8, -8, 16, 16);
        ctx.restore();
      }
    }

    // micro hammer marks and age spots
    const rnd = seeded(123);
    for (let i = 0; i < 5000; i++) {
      ctx.fillStyle = rnd() > 0.5 ? `rgba(255,230,175,${rnd() * 0.06})` : `rgba(80,44,15,${rnd() * 0.08})`;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 0.6 + rnd() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  const bump = makeCanvas(W, H, (ctx, w, h) => {
    ctx.filter = 'grayscale(1) contrast(210%) brightness(90%)';
    ctx.drawImage(color, 0, 0);
  });
  return { color, bump };
}

/* ---------- hand-woven pulu ---------- */

export const PULU_CLOTH = { W: 3.05, Lf: 3.2, Lb: 1.02, wrapR: 0.12, topY: 1.42, total: 3.2 + Math.PI * 0.12 + 1.02 };

export function puluFold(u, c) {
  const { Lf, Lb, wrapR } = PULU_CLOTH;
  const front = c <= Lf;
  if (front) {
    const belowTop = Lf - c;
    const fade = Math.min(1, Math.max(0, belowTop / 0.95));
    const f = 0.205 * Math.sin(2 * Math.PI * 3.25 * u + 0.42) + 0.082 * Math.sin(2 * Math.PI * 6.6 * u + 1.15) + 0.035 * Math.sin(2 * Math.PI * 11.3 * u + 0.3);
    return wrapR + f * fade;
  }
  if (c <= Lf + Math.PI * wrapR) {
    const theta = (c - Lf) / wrapR;
    return wrapR * Math.cos(theta);
  }
  const d = c - Lf - Math.PI * wrapR;
  const fade = Math.min(1, Math.max(0, d / 0.7));
  const f = 0.15 * Math.sin(2 * Math.PI * 3.7 * u + 1.5) + 0.065 * Math.sin(2 * Math.PI * 7.2 * u + 0.2);
  return -wrapR - f * fade;
}

function puluCanvases() {
  const W = 1024, H = 2048;
  const { total, Lf, Lb, wrapR } = PULU_CLOTH;
  const palette = {
    madder: '#8c2f24', madderDeep: '#63231c', madderLight: '#a64b32',
    indigo: '#143b54', indigoDeep: '#0d2638', teal: '#1a807a',
    ecru: '#e4d2aa', ivory: '#f1e3c3', saffron: '#d19143', gold: '#c7a15b', ink: '#261815',
  };
  const c2y = (c) => H * (1 - c / total);
  const y2c = (y) => (1 - y / H) * total;

  const color = makeCanvas(W, H, (ctx) => {
    const rnd = seeded(404);
    // base field
    ctx.fillStyle = palette.madder;
    ctx.fillRect(0, 0, W, H);

    const band = (c0, c1, fill) => {
      const yTop = c2y(c1), yBot = c2y(c0);
      ctx.fillStyle = fill;
      ctx.fillRect(0, yTop, W, yBot - yTop);
    };
    const line = (c, weight, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, c2y(c) - weight / 2, W, weight);
    };

    // ——— lower border: indigo field with ivory mountain-diamond weave ———
    band(0, 0.32, palette.indigo);
    band(0, 0.045, palette.indigoDeep);
    line(0.06, 7, palette.saffron);
    line(0.075, 3, palette.ecru);
    for (let i = 0; i < 16; i++) {
      const cx = i * 64 + 32;
      const cy = c2y(0.19);
      ctx.strokeStyle = i % 2 === 0 ? palette.ivory : palette.saffron;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 72); ctx.lineTo(cx + 44, cy); ctx.lineTo(cx, cy + 72); ctx.lineTo(cx - 44, cy); ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? palette.saffron : palette.teal;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 34); ctx.lineTo(cx + 20, cy); ctx.lineTo(cx, cy + 34); ctx.lineTo(cx - 20, cy); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = palette.ivory;
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      // little stars between diamonds
      const sx = cx + 32;
      ctx.fillStyle = 'rgba(228,210,170,.8)';
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc(sx + Math.cos(k * Math.PI / 2) * 6, cy + Math.sin(k * Math.PI / 2) * 6, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    line(0.305, 5, palette.saffron);
    line(0.325, 4, palette.ivory);

    // ——— ecru border with cinnabar diamonds ———
    band(0.33, 0.43, palette.ecru);
    for (let i = 0; i < 26; i++) {
      const cx = i * 40 + 20;
      const cy = c2y(0.38);
      ctx.fillStyle = i % 2 === 0 ? palette.madder : palette.teal;
      ctx.beginPath(); ctx.moveTo(cx, cy - 18); ctx.lineTo(cx + 13, cy); ctx.lineTo(cx, cy + 18); ctx.lineTo(cx - 13, cy); ctx.closePath(); ctx.fill();
      if (i % 2 === 0) { ctx.fillStyle = palette.saffron; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 6.3); ctx.fill(); }
    }
    line(0.43, 4, palette.madderDeep);
    line(0.455, 12, palette.saffron);
    line(0.476, 3, palette.ivory);

    // ——— madder field I: quiet twill + scattered four-petal flowers ———
    band(0.48, 1.34, palette.madder);
    for (let row = 0; row < 2; row++) {
      const c = 0.64 + row * 0.34;
      for (let i = 0; i < 10; i++) {
        const cx = i * 108 + (row % 2 ? 42 : 88);
        const cy = c2y(c);
        drawFlower(ctx, cx, cy, 19, row % 2 ? palette.gold : palette.saffron, palette.ivory, palette.teal);
        // paired small crosses between
        ctx.strokeStyle = 'rgba(241,227,195,.58)'; ctx.lineWidth = 4;
        const sx = cx + 54;
        ctx.beginPath(); ctx.moveTo(sx - 9, cy - 9); ctx.lineTo(sx + 9, cy + 9); ctx.moveTo(sx + 9, cy - 9); ctx.lineTo(sx - 9, cy + 9); ctx.stroke();
      }
    }
    line(1.30, 3, palette.gold);
    line(1.335, 5, palette.ivory);

    // ——— saffron band with zigzag "mountain" motif ———
    band(1.345, 1.55, palette.saffron);
    ctx.strokeStyle = palette.madderDeep; ctx.lineWidth = 10; ctx.lineJoin = 'miter';
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      const yy = c2y(1.39 + r * 0.085);
      for (let x = -40; x <= W + 40; x += 64) {
        const y = yy + ((x / 64) % 2 === 0 ? -21 : 21);
        if (x === -40) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    line(1.555, 3, palette.ivory);

    // ——— deep indigo divider with turquoise lozenges ———
    band(1.565, 1.725, palette.indigo);
    for (let i = 0; i < 22; i++) {
      const cx = i * 48 + 24, cy = c2y(1.645);
      ctx.fillStyle = i % 2 === 0 ? palette.teal : palette.ecru;
      ctx.beginPath(); ctx.moveTo(cx, cy - 30); ctx.lineTo(cx + 15, cy); ctx.lineTo(cx, cy + 30); ctx.lineTo(cx - 15, cy); ctx.closePath(); ctx.fill();
      if (i % 2 === 0) { ctx.fillStyle = palette.ivory; ctx.beginPath(); ctx.arc(cx, cy, 4.3, 0, 6.3); ctx.fill(); }
    }
    line(1.725, 4, palette.saffron);

    // ——— madder field II: the "endless knot" lattice ———
    band(1.735, 2.37, palette.madder);
    const cyMid = c2y(2.045);
    for (let i = 0; i < 9; i++) {
      const cx = i * 122 + 60;
      drawEndlessKnot(ctx, cx, cyMid, 43, i % 2 === 0 ? palette.ecru : palette.gold);
      ctx.fillStyle = palette.saffron;
      ctx.beginPath(); ctx.arc(cx + 61, cyMid, 5.2, 0, Math.PI * 2); ctx.fill();
    }
    // tiny running stitches above and below
    for (const c of [1.80, 2.30]) {
      ctx.strokeStyle = 'rgba(241,227,195,.62)'; ctx.lineWidth = 3.2; ctx.setLineDash([11, 13]);
      ctx.beginPath(); ctx.moveTo(0, c2y(c)); ctx.lineTo(W, c2y(c)); ctx.stroke(); ctx.setLineDash([]);
    }
    line(2.365, 5, palette.ivory);

    // ——— upper ecru meander band ———
    band(2.375, 2.54, palette.ecru);
    ctx.strokeStyle = palette.madder; ctx.lineWidth = 11; ctx.lineJoin = 'miter'; ctx.lineCap = 'square';
    for (let i = 0; i < 8; i++) {
      const x0 = i * 132 + 14, y = c2y(2.458);
      ctx.beginPath();
      ctx.moveTo(x0, y + 33); ctx.lineTo(x0, y - 33); ctx.lineTo(x0 + 74, y - 33); ctx.lineTo(x0 + 74, y + 15); ctx.lineTo(x0 + 32, y + 15); ctx.lineTo(x0 + 32, y - 9); ctx.lineTo(x0 + 52, y - 9);
      ctx.stroke();
    }
    line(2.54, 6, palette.teal);
    line(2.555, 4, palette.saffron);

    // ——— top border ———
    band(2.565, Lf, palette.madderDeep);
    band(2.74, 2.80, palette.indigo);
    band(2.80, 2.84, palette.saffron);
    band(2.84, Lf, palette.madderDeep);
    for (let i = 0; i < 18; i++) {
      const cx = i * 59 + 20, cy = c2y(2.655);
      ctx.fillStyle = i % 3 === 0 ? palette.teal : palette.gold;
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = palette.ivory; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.stroke();
    }
    // back of the cloth continues in madder with narrow stripes
    for (let c = Lf + Math.PI * wrapR; c < total; c += 0.18) line(c, 16, c % 0.36 < 0.18 ? palette.madderDeep : palette.indigo);
    // selvedges
    for (const x of [0, W - 28]) {
      ctx.fillStyle = palette.madderDeep; ctx.fillRect(x, 0, 28, H);
      ctx.fillStyle = palette.gold; ctx.fillRect(x + (x === 0 ? 25 : 0), 0, 3, H);
    }

    // ——— hand-woven finish: warp/weft grain, slubs, soft irregular dye ———
    for (let y = 0; y < H; y += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.025 + rnd() * 0.045})`;
      ctx.fillRect(0, y, W, 1.1);
      if (y % 6 === 0) { ctx.fillStyle = 'rgba(255,235,205,.035)'; ctx.fillRect(0, y + 2, W, 0.9); }
    }
    for (let x = 0; x < W; x += 3) {
      ctx.fillStyle = `rgba(10,5,2,${0.02 + rnd() * 0.035})`;
      ctx.fillRect(x, 0, 1, H);
    }
    for (let i = 0; i < 450; i++) {
      const x = rnd() * W, y = rnd() * H;
      ctx.strokeStyle = rnd() > 0.5 ? `rgba(255,230,190,${0.05 + rnd() * 0.12})` : `rgba(20,8,4,${0.06 + rnd() * 0.12})`;
      ctx.lineWidth = 0.8 + rnd() * 1.6;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 4, y + 10 + rnd() * 48); ctx.stroke();
    }
    // gentle dye variation
    for (let i = 0; i < 22; i++) {
      const x = rnd() * W, y = rnd() * H, r = 100 + rnd() * 250;
      const g2 = ctx.createRadialGradient(x, y, 0, x, y, r);
      g2.addColorStop(0, rnd() > 0.5 ? 'rgba(255,210,150,.05)' : 'rgba(20,10,15,.08)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
  const bump = makeCanvas(512, 1024, (ctx, w, h) => {
    const rnd = seeded(405);
    ctx.fillStyle = '#8b8b8b'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { ctx.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.1})`; ctx.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { ctx.fillStyle = `rgba(255,255,255,${0.03 + rnd() * 0.07})`; ctx.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 250; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.13)';
      ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 1.5, 5 + rnd() * 28);
    }
  });
  return { color, bump };
}

function drawFlower(ctx, x, y, r, petal, light, accent) {
  for (let k = 0; k < 4; k++) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(k * Math.PI / 2 + Math.PI / 4);
    ctx.fillStyle = petal;
    ctx.beginPath(); ctx.ellipse(0, -r * 0.62, r * 0.30, r * 0.62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = light;
  ctx.beginPath(); ctx.arc(x, y, r * 0.26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath(); ctx.arc(x, y, r * 0.12, 0, Math.PI * 2); ctx.fill();
}

function drawEndlessKnot(ctx, x, y, r, col) {
  // a compact lattice evoking the auspicious endless knot
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = col;
  ctx.lineWidth = 6.5;
  ctx.lineJoin = 'round';
  const s = r * 0.72;
  for (let i = 0; i < 2; i++) {
    ctx.save();
    ctx.rotate(i * Math.PI / 4);
    ctx.strokeRect(-s * 0.62, -s * 0.62, s * 1.24, s * 1.24);
    ctx.restore();
  }
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.13, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* ---------- material kit ---------- */

export function createMaterials() {
  const turquoiseTex = textureFromCanvas(turquoiseCanvas());
  const coralTex = textureFromCanvas(coralCanvas());
  const amberTex = textureFromCanvas(amberCanvas());
  const dziTex = textureFromCanvas(dziCanvas());
  const woodTex = textureFromCanvas(woodCanvas());
  const eng = engravingCanvases();
  const engMap = textureFromCanvas(eng.color, { wrap: true });
  const engBump = textureFromCanvas(eng.bump, { srgb: false, wrap: true });
  engMap.wrapS = THREE.RepeatWrapping; engMap.wrapT = THREE.ClampToEdgeWrapping;
  engBump.wrapS = THREE.RepeatWrapping; engBump.wrapT = THREE.ClampToEdgeWrapping;
  const pulu = puluCanvases();
  const puluMap = textureFromCanvas(pulu.color);
  const puluBump = textureFromCanvas(pulu.bump, { srgb: false });

  const M = {
    silver: new THREE.MeshPhysicalMaterial({ color: 0xd9d2c2, metalness: 1, roughness: 0.22, envMapIntensity: 1.25, clearcoat: 0.12, clearcoatRoughness: 0.3 }),
    antiqueSilver: new THREE.MeshPhysicalMaterial({ color: 0xbfb6a2, metalness: 1, roughness: 0.33, envMapIntensity: 1.1 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xe3b76b, metalness: 1, roughness: 0.19, envMapIntensity: 1.25, clearcoat: 0.1, clearcoatRoughness: 0.25 }),
    antiqueGold: new THREE.MeshPhysicalMaterial({ color: 0xc99850, metalness: 1, roughness: 0.3, envMapIntensity: 1.1 }),
    brightBrass: new THREE.MeshPhysicalMaterial({ color: 0xd5a45a, metalness: 1, roughness: 0.23, envMapIntensity: 1.2 }),
    turquoise: new THREE.MeshPhysicalMaterial({ map: turquoiseTex, color: 0xffffff, roughness: 0.2, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 1.05, sheen: 0.15, sheenColor: new THREE.Color(0x7fe5da) }),
    turquoiseDark: new THREE.MeshPhysicalMaterial({ map: turquoiseTex, color: 0xb7d8d4, roughness: 0.24, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.16, envMapIntensity: 1.0 }),
    coral: new THREE.MeshPhysicalMaterial({ map: coralTex, color: 0xffffff, roughness: 0.3, metalness: 0, clearcoat: 0.4, clearcoatRoughness: 0.2, envMapIntensity: 0.95 }),
    amber: new THREE.MeshPhysicalMaterial({ map: amberTex, color: 0xffffff, roughness: 0.15, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.08, envMapIntensity: 1.1, emissive: 0x4b1d00, emissiveIntensity: 0.22, sheen: 0.25, sheenColor: new THREE.Color(0xffd58c) }),
    dzi: new THREE.MeshPhysicalMaterial({ map: dziTex, color: 0xffffff, roughness: 0.19, metalness: 0.05, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 1.05 }),
    cordRed: new THREE.MeshPhysicalMaterial({ color: 0x9d382b, roughness: 0.58, metalness: 0, sheen: 0.75, sheenColor: new THREE.Color(0xf49b79), sheenRoughness: 0.45 }),
    cordIvory: new THREE.MeshPhysicalMaterial({ color: 0xd8c199, roughness: 0.55, metalness: 0, sheen: 0.65, sheenColor: new THREE.Color(0xfff1d5), sheenRoughness: 0.45 }),
    cordGold: new THREE.MeshPhysicalMaterial({ color: 0xc09754, roughness: 0.42, metalness: 0.55, sheen: 0.5, sheenColor: new THREE.Color(0xffe2a5), sheenRoughness: 0.4 }),
    wood: new THREE.MeshPhysicalMaterial({ map: woodTex, roughness: 0.4, metalness: 0, clearcoat: 0.38, clearcoatRoughness: 0.3, envMapIntensity: 0.9 }),
    bronzeRod: new THREE.MeshPhysicalMaterial({ color: 0x8d6a3f, metalness: 1, roughness: 0.36, envMapIntensity: 0.9 }),
    pulu: new THREE.MeshPhysicalMaterial({ map: puluMap, bumpMap: puluBump, bumpScale: 0.04, roughness: 0.82, metalness: 0, sheen: 0.3, sheenColor: new THREE.Color(0xe8f1ff), sheenRoughness: 0.55, side: THREE.DoubleSide, envMapIntensity: 0.5 }),
    fringeEcru: new THREE.MeshStandardMaterial({ color: 0xdcc99f, roughness: 0.9 }),
    fringeGold: new THREE.MeshStandardMaterial({ color: 0xc69854, roughness: 0.82 }),
    fringeRed: new THREE.MeshStandardMaterial({ color: 0x8b3728, roughness: 0.9 }),
    plinth: new THREE.MeshPhysicalMaterial({ color: 0x131a1d, metalness: 0.42, roughness: 0.25, clearcoat: 0.6, clearcoatRoughness: 0.22, envMapIntensity: 0.7 }),
    plinthWarm: new THREE.MeshPhysicalMaterial({ color: 0x1c1614, metalness: 0.36, roughness: 0.29, clearcoat: 0.5, clearcoatRoughness: 0.26, envMapIntensity: 0.65 }),
  };
  M.drum = new THREE.MeshPhysicalMaterial({ map: engMap, bumpMap: engBump, bumpScale: 0.032, color: 0xffffff, metalness: 1, roughness: 0.27, envMapIntensity: 1.25, clearcoat: 0.08, clearcoatRoughness: 0.25 });
  M.finialGold = new THREE.MeshPhysicalMaterial({ color: 0xe1b05f, metalness: 1, roughness: 0.16, envMapIntensity: 1.3, clearcoat: 0.15, clearcoatRoughness: 0.2 });
  return M;
}
