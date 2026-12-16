(() => {
  "use strict";
  const BL = window.BL;
  const { makeVox, voxelGeometry, merge, geometry } = BL.models;
  const GOLD = "#d4a017", GOLD_HI = "#f4d56a", GOLD_DK = "#8a6910", GRIP = "#5a3a1a";
  const LASH = "#3a1c10", BROW = "#241008", PAINT = "#b42318";
  const SKIN = "#e9b99a", WHITE = "#f6f3ee", IRIS = "#1fae5b", PUPIL = "#1a120e";
  const LIP = "#c45b66", LIP_DK = "#8d3a44", LIP_LT = "#e08a90", MOLE = "#2a160f";
  const GLYPH = {
    S: ["111", "100", "111", "001", "111"],
    V: ["101", "101", "101", "101", "010"],
    R: ["110", "101", "110", "101", "101"],
    N: ["101", "111", "101", "101", "101"],
    O: ["111", "101", "101", "101", "111"],
    C: ["111", "100", "100", "100", "111"],
    I: ["111", "010", "010", "010", "111"],
    E: ["111", "100", "110", "100", "111"],
    T: ["111", "010", "010", "010", "010"],
    Y: ["101", "101", "010", "010", "010"],
    "1": ["010", "110", "010", "010", "111"],
    "9": ["111", "101", "111", "001", "111"],
    "3": ["111", "001", "011", "001", "111"],
    "}": ["110", "001", "001", "001", "110"],
    "{": ["011", "100", "100", "100", "011"],
    "Λ": ["010", "101", "101", "101", "101"]
  };
  const stamp = (word, put) => {
    let pen = 0;
    for (const ch of word) {
      if (ch === " ") { pen += 2; continue; }
      const g = GLYPH[ch];
      for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (g[r][c] === "1") put(pen + c, r);
      pen += 4;
    }
  };
  const swordGeometry = (h) => {
    const H = BL.heroBody, geo = geometry();
    H.loft(geo, [[-1.5, 0.28, 0.42, 0.16], [-1.25, 0.48, 0.7, 0.22], [-0.95, 0.48, 0.7, 0.22], [-0.75, 0.32, 0.46, 0.16]], GOLD);
    H.loft(geo, [[-0.75, 0.4, 0.46, 0.16], [1.15, 0.4, 0.46, 0.16]], GRIP, [false, false]);
    H.loft(geo, [[1.15, 0.36, 1.85, 0.16], [1.65, 0.36, 1.85, 0.16]], [GOLD, GOLD_HI]);
    H.loft(geo, [[1.65, 0.2, 0.82, 0.16], [9.4, 0.17, 0.7, 0.14], [12.1, 0.12, 0.42, 0.09], [13.4, 0.03, 0.05, 0.02]], [GOLD, GOLD, GOLD_HI]);
    for (const side of [-1, 1]) H.poly(geo, [[side * 0.2, 2.2, -0.18], [side * 0.2, 2.2, 0.18], [side * 0.17, 9.2, 0.12], [side * 0.17, 9.2, -0.12]], GOLD_HI, [side, 0, 0], 0.35);
    const cw = 0.15, y0 = 3.15, z0 = -2.5 * cw;
    stamp("SVRN SOCIETY", (c, r) => {
      const y = y0 + c * cw, z = z0 + (4 - r) * cw;
      for (const side of [-1, 1]) {
        const x = side * 0.22;
        H.poly(geo, [[x, y, z], [x, y, z + cw * 0.82], [x, y + cw * 0.82, z + cw * 0.82], [x, y + cw * 0.82, z]], GOLD_DK, [side, 0, 0], 0.12);
      }
    });
    return Object.assign(H.scaled(geo, h / 16), { slingTurn: Math.PI / 2, slingHiltUp: true });
  };
  const facePaint = (shut) => {
    const H = BL.heroBody, g = geometry(), z = 3.2, F = H.FRONT;
    for (const side of [-1, 1]) {
      const s = side;
      const top = [], bot = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12, p = 0.67;
        const arch = t <= p ? Math.sin(t / p * Math.PI / 2) : Math.cos((t - p) / (1 - p) * Math.PI / 2);
        const th = (t <= p ? 0.009 + 0.003 * arch : 0.01 * arch);
        const y = 3.9 + 0.64 * arch, x = s * (0.46 + t * 2.28);
        top.push([x, y + th * 0.4, z]);
        bot.push([x, y - th * 0.6, z]);
      }
      H.slab(g, top.concat(bot.reverse()), F, 0.012, 1, BROW, "#100804");
      H.slab(g, H.rect(s * 0.68, s * 2.58, 2.48, 3.84, z - 0.02, 0), F, 0.07, 1, SKIN);
      const lid = [], lidB = [];
      for (let i = 0; i <= 8; i++) {
        const t = i / 8, x = s * (0.96 + t * 1.52);
        const y = 3.16 + Math.sin(t * Math.PI) * 0.36 + (t > 0.78 ? (t - 0.78) * 0.55 : 0);
        const th = 0.032 * (1 - t * 0.45);
        lid.push([x, y + th, z + 0.1]);
        lidB.push([x, y - th * 0.25, z + 0.1]);
      }
      if (!shut) {
        H.slab(g, [
          [s * 0.92, 3.14, z], [s * 1.32, 3.48, z], [s * 1.92, 3.52, z], [s * 2.42, 3.16, z], [s * 1.88, 2.9, z], [s * 1.26, 2.86, z]
        ], F, 0.045, 1, WHITE, "#e3ddd2");
        H.slab(g, [
          [s * 1.38, 3.26, z + 0.05], [s * 1.68, 3.4, z + 0.05], [s * 2.02, 3.26, z + 0.05], [s * 1.9, 3.02, z + 0.05], [s * 1.46, 3.0, z + 0.05]
        ], F, 0.03, 1, IRIS, "#146b38");
        H.slab(g, H.rect(s * 1.58, s * 1.8, 3.08, 3.3, z + 0.09, 0.03), F, 0.022, 1, PUPIL);
        H.slab(g, H.rect(s * 1.5, s * 1.6, 3.28, 3.38, z + 0.12, 0), F, 0.016, 1, "#ffffff");
      } else {
        H.slab(g, [[s * 0.96, 3.16, z], [s * 2.36, 3.2, z], [s * 2.36, 3.08, z], [s * 0.96, 3.06, z]], F, 0.03, 1, LASH);
      }
      H.slab(g, lid.concat(lidB.reverse()), F, 0.025, 1, LASH);
    }
    const x0 = 1.55, x1 = 2.72, slant = 0.16, thick = 0.14, step = 0.44, yTop = 2.46, zs = 3.08;
    for (let i = 0; i < 3; i++) {
      const y = yTop - i * step;
      H.slab(g, [[x0, y - slant, zs], [x1, y, zs], [x1, y - thick, zs], [x0, y - slant - thick, zs]], F, 0.04, 1, PAINT, "#8e1a12");
    }
    H.slab(g, H.rect(-1.05, 1.05, 0.62, 1.55, z - 0.04, 0.06), F, 0.06, 1, SKIN);
    H.slab(g, [[0, 1.24, z], [-0.24, 1.44, z], [-0.58, 1.3, z], [-0.86, 1.12, z], [-0.32, 1.06, z]], F, 0.045, 1, LIP, LIP_DK);
    H.slab(g, [[0, 1.24, z], [0.32, 1.06, z], [0.86, 1.12, z], [0.58, 1.3, z], [0.24, 1.44, z]], F, 0.045, 1, LIP, LIP_DK);
    H.slab(g, [[-0.8, 1.1, z + 0.01], [-0.42, 0.74, z + 0.01], [0, 0.64, z + 0.01], [0.42, 0.74, z + 0.01], [0.8, 1.1, z + 0.01], [0, 1.18, z + 0.01]], F, 0.05, 1, LIP, LIP_LT);
    H.slab(g, H.rect(-2.9, -2.48, 2.55, 2.98, z + 0.03, 0.05), F, 0.05, 1, "#120c09");
    H.slab(g, H.rect(-1.08, -0.96, 1.34, 1.46, z + 0.02, 0), F, 0.022, 1, MOLE);
    H.slab(g, H.rect(-2.15, 2.15, 4.42, 5.05, 3.18, 0.1), F, 0.055, 0.78, "#e6b325", "#f6d56a", 0.55);
    H.slab(g, [[0, 4.15, 3.32], [0.36, 4.78, 3.4], [0, 5.42, 3.32], [-0.36, 4.78, 3.4]], F, 0.08, 0.7, "#fff6d2", "#fff6d2", 1);
    return g;
  };

  const hairVox = (u, palette, P) => {
    const v = makeVox();
    const grain = (x, y, z) => ((Math.imul(x + 3, 73856093) ^ Math.imul(y + 5, 19349663) ^ Math.imul(z + 7, 83492791)) >>> 0) % 100;
    const lock = (x, y, z) => v.set(x, y, z, grain(x, y, z) < 16 ? 3 : 2);
    for (let x = 1; x <= 5; x++) for (let z = 1; z <= 4; z++) {
      lock(x, 6, z);
      if (x >= 2 && x <= 4 && z >= 2 && z <= 3) lock(x, 7, z);
    }
    return voxelGeometry(v, { unit: u, palette: [palette[P.skin], palette[P.hair], palette[P.hair], palette[P.hairDk]], origin: { x: -3.5 * u, y: 0, z: -3 * u } });
  };
  const hairFront = () => {
    const H = BL.heroBody, g = geometry(), C = "#7b3a1d", D = "#5e2c16", F = H.FRONT;
    const strip = (pts, dx, dy, dz, deep, c) => {
      const a = [], b = [];
      for (const p of pts) { a.push([p[0] + dx, p[1] + dy, p[2] + dz]); b.push([p[0] - dx, p[1] - dy, p[2] - dz]); }
      H.slab(g, a.concat(b.reverse()), F, deep, 1, c, D);
    };
    const bang = (x0, y0, z0, x1, y1, z1, w, deep, c) => {
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        pts.push([
          x0 + (x1 - x0) * t,
          y0 + (y1 - y0) * t + 0.16 * Math.sin(t * Math.PI * 1.1),
          z0 + (z1 - z0) * t + 0.08 * Math.sin(t * Math.PI)
        ]);
      }
      strip(pts, 0, w, 0, deep, c);
    };
    bang(-1.2, 6.9, 3.12, 2.15, 5.45, 3.28, 0.18, 0.14, C);
    bang(-0.95, 6.55, 3.22, 1.85, 5.35, 3.38, 0.14, 0.11, D);
    bang(-1.15, 7.2, 3.0, 1.45, 5.75, 3.18, 0.13, 0.1, C);
    const fall = (x0, z0, x1, z1, y0, y1, w, c) => {
      const pts = [];
      for (let i = 0; i <= 9; i++) {
        const t = i / 9;
        pts.push([
          x0 + (x1 - x0) * t + 0.16 * Math.sin(t * Math.PI * 1.35),
          y0 + (y1 - y0) * t,
          z0 + (z1 - z0) * t + 0.1 * Math.sin(t * Math.PI * 1.1)
        ]);
      }
      strip(pts, w, 0, 0, 0.11, c);
    };
    fall(2.4, 3.05, 2.15, 3.2, 5.9, 3.7, 0.12, C);
    fall(-2.2, 3.02, -2.05, 3.18, 5.85, 3.65, 0.11, D);
    return g;
  };
  const withFace = (k, wear) => {
    const H = BL.heroBody, body = wear(), u = k.u, t = k.traits, P = k.P;
    const palette = [];
    palette[P.skin] = H.shade(t.skin, 1);
    palette[P.hair] = H.shade(t.hair, 1);
    palette[P.hairDk] = H.shade(t.hair, 0.85);
    palette[P.nose] = H.shade(t.skin, 1.18);
    const stock = H.head({ u, traits: { ...t, hairless: true } }, { palette, P });
    const hair = merge(hairVox(u, palette, P), H.scaled(hairFront(), u));
    body.headOpen = merge(stock.headOpen, H.scaled(facePaint(false), u), hair);
    body.headClosed = merge(stock.headClosed, H.scaled(facePaint(true), u), hair);
    return { H, body, u };
  };

  const CU = 0.025;
  const CP = ["#e8d2ae", "#d2b48a", "#b89068", "#5c4030", "#3e291c", "#ffffff", "#4eb6e8", "#0c0c0c", "#ffffff", "#e7a0b0", "#f6e6cc"];
  const C = { body: 0, shade: 1, warm: 2, seal: 3, sealDk: 4, white: 5, eye: 6, pupil: 7, glint: 8, nose: 9, mask: 10 };
  const catBody = () => {
    const v = makeVox();
    v.fill(-4, 3, 11, 16, -7, 5, C.body);
    v.fill(-5, 4, 11, 15, -7, -1, C.body);
    v.fill(-5, 4, 12, 16, 1, 5, C.body);
    v.fill(-3, 2, 15, 16, -7, -1, C.shade);
    v.fill(-2, 1, 16, 17, -6, 1, C.shade);
    v.fill(-3, 2, 12, 15, -8, -5, C.warm);
    v.fill(-2, 1, 14, 16, -9, -7, C.seal);
    v.fill(-5, -3, 10, 13, -11, -8, C.warm);
    v.fill(2, 4, 10, 13, -11, -8, C.warm);
    v.fill(-4, -3, 9, 11, -12, -10, C.shade);
    v.fill(2, 3, 9, 11, -12, -10, C.shade);
    v.fill(-5, 4, 11, 15, 6, 7, C.body);
    v.fill(-4, 3, 10, 14, 7, 8, C.body);
    v.fill(-6, -4, 12, 14, 6, 7, C.shade);
    v.fill(3, 5, 12, 14, 6, 7, C.shade);
    v.fill(-3, 2, 9, 13, 8, 9, C.body);
    v.fill(-5, -3, 11, 13, 7, 8, C.shade);
    v.fill(2, 4, 11, 13, 7, 8, C.shade);
    v.fill(-1, 0, 11, 14, 8, 9, C.white);
    v.fill(-1, 0, 12, 13, 9, 10, C.white);
    v.fill(-2, 1, 15, 17, 3, 6, C.body);
    v.fill(-3, 2, 16, 20, 5, 9, C.body);
    v.fill(-2, 1, 19, 21, 6, 9, C.warm);
    v.fill(-3, 2, 17, 21, 10, 12, C.mask);
    v.fill(-2, 1, 16, 18, 12, 13, C.mask);
    v.fill(-1, 0, 15, 16, 12, 14, C.white);
    v.fill(-1, 0, 18, 18, 14, 14, C.nose);
    v.set(-3, 20, 12, C.glint); v.set(-2, 20, 12, C.eye);
    v.set(-3, 19, 12, C.eye); v.set(-2, 19, 12, C.pupil);
    v.set(2, 20, 12, C.glint); v.set(1, 20, 12, C.eye);
    v.set(2, 19, 12, C.eye); v.set(1, 19, 12, C.pupil);
    v.fill(-5, -4, 16, 18, 8, 11, C.body);
    v.fill(-6, -5, 16, 18, 9, 10, C.shade);
    v.fill(3, 4, 16, 18, 8, 11, C.body);
    v.fill(4, 5, 16, 18, 9, 10, C.shade);
    v.fill(-4, -2, 21, 22, 7, 10, C.seal);
    v.fill(-3, -2, 23, 23, 8, 9, C.seal);
    v.set(-3, 24, 8, C.seal); v.set(-3, 25, 8, C.sealDk);
    v.fill(1, 3, 21, 22, 7, 10, C.seal);
    v.fill(1, 2, 23, 23, 8, 9, C.seal);
    v.set(2, 24, 8, C.seal); v.set(2, 25, 8, C.sealDk);
    return v;
  };
  const catLeg = () => {
    const v = makeVox();
    v.fill(-1, 1, -5, -1, -1, 1, C.warm);
    v.fill(-1, 1, -8, -5, -1, 1, C.seal);
    v.fill(-1, 1, -6, -3, -3, -2, C.seal);
    v.fill(0, 0, -5, -4, -4, -3, C.sealDk);
    v.fill(-1, 1, -11, -8, -1, 1, C.white);
    v.fill(-1, 1, -11, -9, 2, 3, C.white);
    return v;
  };
  const catTail = () => {
    const v = makeVox();
    const steps = [[0, 0], [1, -1], [1, -2], [2, -3], [3, -4], [4, -5], [5, -6], [6, -6], [7, -5], [8, -4], [9, -3], [10, -2], [11, -1], [12, 0]];
    for (const [y, z] of steps) v.fill(-1, 1, y, y + 2, z - 1, z + 1, C.seal);
    v.fill(-1, 1, 10, 14, -2, 2, C.sealDk);
    return v;
  };
  const toshi = (k) => {
    const { createNode, addChild } = BL.scene;
    const g = (vox, origin) => voxelGeometry(vox, { unit: CU, palette: CP, origin });
    const whisk = (s, dy) => BL.models.box({ w: 4.2 * CU, h: 0.18 * CU, d: 0.18 * CU, color: "#fbfaf6", offset: { x: s * 4.2 * CU, y: (17 + dy) * CU, z: 15.1 * CU } });
    const node = createNode({
      position: { x: 0.75 * k.h, y: -k.legH, z: -0.12 * k.h },
      geometry: merge(g(catBody()), whisk(-1, 0), whisk(-1, 0.85), whisk(1, 0), whisk(1, 0.85))
    });
    const leg = g(catLeg(), { x: -0.5 * CU, y: 0, z: -0.5 * CU });
    node.legs = [[-3, 4], [2, 4], [-3, -6], [2, -6]].map(([x, z]) => {
      const n = createNode({ position: { x: x * CU, y: 11 * CU, z: z * CU }, geometry: leg });
      addChild(node, n);
      return n;
    });
    node.tail = createNode({ position: { x: -0.5 * CU, y: 14 * CU, z: -9 * CU }, geometry: g(catTail(), { x: -0.5 * CU, y: 0, z: 0 }) });
    addChild(node, node.tail);
    node.packAt = { y: 17 * CU, z: -1 * CU, scale: 0.55 };
    return node;
  };
  const RED = "#ab0a0b", CLOTH = "#f4f1ea", LEATHER = "#6b3e22", LACE = "#3a2416";
  const rgb = BL.math.hexToRgb, RED_R = rgb(RED), LINE_R = rgb("#6a090c"), GOLD_R = rgb("#e8c45a");
  const arc = (g, rings, a0, a1, n, inset, color, back) => {
    const R = rings.map(([rx, rz, y, dz]) => {
      const ring = [];
      for (let s = 0; s <= n; s++) {
        const a = a0 + (a1 - a0) * s / n;
        ring.push(BL.models.pushVert(g, Math.cos(a) * (rx - inset), y, Math.sin(a) * (rz - inset) + (dz || 0)));
      }
      return ring;
    });
    for (let p = 0; p < R.length - 1; p++) for (let s = 0; s < n; s++) {
      const q = [R[p][s], R[p][s + 1], R[p + 1][s + 1], R[p + 1][s]];
      BL.models.face(g, q, color);
      if (back) BL.models.face(g, q.slice().reverse(), back);
    }
    return R;
  };
  const mono = (g, x, y, z, s) => {
    const H = BL.heroBody, w = s * 0.055;
    const seg = (a, b) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, ox = -dy / len * w, oy = dx / len * w;
      H.poly(g, [[x + a[0] + ox, y + a[1] + oy, z], [x + a[0] - ox, y + a[1] - oy, z], [x + b[0] - ox, y + b[1] - oy, z], [x + b[0] + ox, y + b[1] + oy, z]], "#e8c45a", [0, 0, -1], 0.4);
    };
    const brace = (sg) => {
      const c = sg * s * 0.42;
      seg([c * 0.25, 0], [c, s * 0.22]);
      seg([c, s * 0.22], [c * 1.15, s * 0.5]);
      seg([c * 1.15, s * 0.5], [c, s * 0.78]);
      seg([c, s * 0.78], [c * 0.25, s]);
    };
    brace(-1);
    brace(1);
    seg([-s * 0.28, s * 0.04], [0, s * 0.96]);
    seg([s * 0.28, s * 0.04], [0, s * 0.96]);
  };
  const cloakGeo = (k) => {
    const g = geometry(), hem = -k.legH + 0.1, open = 0.62, n = 10;
    const a0 = Math.PI / 2 + open, a1 = Math.PI / 2 + Math.PI * 2 - open;
    const rings = [[0.34, 0.28, hem, 0], [0.32, 0.26, hem * 0.55, 0], [0.29, 0.23, 0.02, 0], [0.27, 0.21, 0.16, 0], [0.25, 0.19, 0.3, 0], [0.24, 0.18, 0.42, 0], [0.2, 0.15, 0.52, 0]];
    arc(g, rings, a0, a1, n, 0, RED_R, LINE_R);
    arc(g, rings, a0, a1, n, 0.014, LINE_R, null);
    arc(g, [[0.26, 0.2, 0.4, 0], [0.23, 0.17, 0.52, 0]], Math.PI / 2 + 0.42, Math.PI / 2 + Math.PI * 2 - 0.42, n, 0, RED_R, LINE_R);
    const span = (y) => 0.2 + Math.max(0, 0.42 - y) * 0.22;
    for (let row = 0; row < 8; row++) {
      const y = hem + 0.03 + row * 0.09, shift = (row % 2) * 0.05, zb = -0.17 - Math.max(0, 0.42 - y) * 0.28;
      for (let col = -3; col <= 3; col++) {
        const x = col * 0.09 + shift;
        if (Math.abs(x) > span(y) - 0.04) continue;
        if (y > 0.22 && y < 0.52 && Math.abs(x) < 0.1) continue;
        mono(g, x, y, zb, 0.042);
        BL.heroBody.poly(g, [[x + 0.048, y + 0.02, zb], [x + 0.056, y + 0.028, zb], [x + 0.048, y + 0.036, zb], [x + 0.04, y + 0.028, zb]], "#f0c24a", [0, 0, -1], 0.55);
      }
    }
    const crestZ = -0.24, ay = 0.36;
    const bx = (w, h, d, x, y, z) => BL.models.box({ w, h, d, color: "#f0c24a", emissive: 0.82, offset: { x, y, z } });
    const coinAt = (x, y) => BL.models.moved(BL.models.lathe({ profile: [[0, -0.004], [0.016, -0.004], [0.016, 0.004], [0, 0.004]], segments: 8, color: "#f6d56a", emissive: 0.95 }), x, y, crestZ - 0.02);
    const bolt = () => merge(bx(0.01, 0.1, 0.008, 0, 0.02, crestZ), bx(0.028, 0.02, 0.01, 0, -0.04, crestZ));
    return merge(g,
      bx(0.17, 0.2, 0.012, 0, ay, crestZ),
      BL.models.box({ w: 0.13, h: 0.15, d: 0.014, color: RED, offset: { y: ay, z: crestZ - 0.01 } }),
      bx(0.15, 0.022, 0.016, 0, ay - 0.01, crestZ - 0.016),
      coinAt(0, ay - 0.01), coinAt(-0.04, ay + 0.05), coinAt(0.04, ay + 0.05), coinAt(0, ay - 0.08),
      BL.models.moved(bolt(), 0, ay + 0.18, 0),
      BL.models.moved(BL.models.turnedZ(bolt(), 0.7), 0, ay + 0.16, 0),
      BL.models.moved(BL.models.turnedZ(bolt(), -0.7), 0, ay + 0.16, 0),
      bx(0.1, 0.024, 0.01, 0, ay - 0.13, crestZ - 0.012));
  };
  const hoodGeo = () => {
    const g = geometry(), open = 0.72, a0 = Math.PI / 2 + open, a1 = Math.PI / 2 + Math.PI * 2 - open, n = 10;
    const rings = [[0.2, 0.18, -0.02, 0.02], [0.22, 0.2, 0.08, 0.02], [0.23, 0.21, 0.2, 0], [0.21, 0.19, 0.34, -0.01], [0.14, 0.13, 0.46, -0.02], [0.05, 0.05, 0.56, -0.02]];
    arc(g, rings, a0, a1, n, 0, RED_R, LINE_R);
    arc(g, rings, a0, a1, n, 0.016, LINE_R, null);
    for (let i = 0; i < 3; i++) mono(g, (i - 1) * 0.07, 0.22 - i * 0.06, -0.2, 0.03);
    return g;
  };
  const dragonGeo = () => {
    const M = BL.models, BLK = "#1a1a1c", GLD = "#f0c24a", MEM = "#4a2870";
    const lathe = (profile, seg, color, e) => M.lathe({ profile, segments: seg, color, emissive: e || 0 });
    const head = M.moved(lathe([[0, -0.05], [0.07, -0.01], [0.078, 0.05], [0.05, 0.11], [0, 0.14]], 10, BLK), 0, 0.08, 0.12);
    const snout = M.moved(M.turnedX(lathe([[0, 0], [0.035, 0.02], [0.028, 0.1], [0.012, 0.16], [0, 0.18]], 8, BLK), -Math.PI / 2), 0, 0.06, 0.16);
    const body = lathe([[0, -0.08], [0.07, -0.02], [0.08, 0.08], [0.05, 0.16], [0, 0.2]], 10, BLK);
    const belly = M.moved(lathe([[0, -0.04], [0.045, 0], [0.04, 0.1], [0, 0.14]], 8, "#c6a56a"), 0, -0.03, 0.02);
    const eye = (s) => M.moved(lathe([[0, -0.01], [0.022, -0.004], [0.022, 0.012], [0, 0.018]], 8, GLD, 0.75), s * 0.06, 0.1, 0.18);
    const horn = (s) => M.moved(lathe([[0, 0], [0.012, 0.01], [0.008, 0.05], [0, 0.07]], 6, GLD, 0.4), s * 0.04, 0.18, 0.1);
    const wing = (s) => {
      const mesh = geometry(), N = 6, edge = [], bone = [], foot = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        edge.push(M.pushVert(mesh, s * (0.06 + Math.sin(t * Math.PI * 0.5) * 0.4), 0.12 + Math.sin(t * Math.PI) * 0.18, 0.02 - t * 0.08));
        bone.push(M.pushVert(mesh, s * (0.05 + Math.sin(t * Math.PI * 0.5) * 0.36), 0.09 + Math.sin(t * Math.PI) * 0.12, 0.035 - t * 0.06));
        foot.push(M.pushVert(mesh, s * (0.04 + t * 0.14), -0.04 + t * 0.03, 0.05));
      }
      for (let i = 0; i < N; i++) {
        const q = [edge[i], edge[i + 1], foot[i + 1], foot[i]];
        M.face(mesh, q, rgb(MEM));
        M.face(mesh, q.slice().reverse(), rgb("#2a1848"));
        const boneQ = [edge[i], bone[i], bone[i + 1], edge[i + 1]];
        M.face(mesh, boneQ, rgb("#141416"));
        M.face(mesh, boneQ.slice().reverse(), rgb("#141416"));
      }
      return mesh;
    };
    const tail = M.tube({
      path: (t) => ({ x: Math.sin(t * 2.2) * 0.06, y: 0.04 + t * 0.08, z: -0.08 - t * 0.28 }),
      radius: (t) => 0.035 * (1 - t * 0.65), rings: 8, segments: 6, colorFn: () => BLK
    });
    const spade = M.moved(M.lathe({ profile: [[0, -0.01], [0.05, 0], [0.01, 0.04], [0, 0.05]], segments: 4, color: BLK }), 0.05, 0.12, -0.36);
    return merge(head, snout, body, belly, eye(-1), eye(1), horn(-1), horn(1), wing(-1), wing(1), tail, spade,
      M.box({ w: 0.012, h: 0.04, d: 0.012, color: GLD, emissive: 0.3, offset: { y: 0.1, z: -0.02 } }),
      M.box({ w: 0.012, h: 0.035, d: 0.012, color: GLD, emissive: 0.3, offset: { y: 0.09, z: 0.04 } }),
      M.box({ w: 0.03, h: 0.04, d: 0.03, color: BLK, offset: { x: -0.05, y: -0.08, z: 0.05 } }),
      M.box({ w: 0.03, h: 0.04, d: 0.03, color: BLK, offset: { x: 0.05, y: -0.08, z: 0.05 } }),
      M.box({ w: 0.028, h: 0.035, d: 0.028, color: BLK, offset: { x: -0.045, y: -0.07, z: -0.04 } }),
      M.box({ w: 0.028, h: 0.035, d: 0.028, color: BLK, offset: { x: 0.045, y: -0.07, z: -0.04 } }));
  };
  const flameGeo = () => merge(
    BL.models.box({ w: 0.03, h: 0.05, d: 0.02, color: "#ff9a1a", emissive: 0.95, offset: { y: 0.025 } }),
    BL.models.box({ w: 0.016, h: 0.04, d: 0.012, color: "#ffe08a", emissive: 1, offset: { y: 0.06 } })
  );
  BL.characters.add({
    handle: "SVRNSociety",
    display: "Humble Warrior",
    joined: 1795200111,
    lastCommit: 1795200111,
    look: { build: "slim", skin: "#e9b99a", hair: "#7b3a1d", eyeColor: "#1fae5b", face: "nose", height: 1.0, noBrow: true, wideEyes: true, noFlaps: true },
    voice: { poke: "You are loved.", idle: ["Stay humble, stack sats.", "SVRN under God, not man."] },
    dress: {
      torso(k, v) {
        const white = k.color(CLOTH), skin = k.P.skin;
        v.fill(0, 8, 0, 3, 0, 5, white);
        v.fill(1, 7, 4, 7, 1, 4, white);
        v.fill(2, 6, 7, 7, 4, 5, skin);
      },
      gear(k) {
        const u = k.u, hide = k.color(LEATHER), white = k.color(CLOTH);
        const arm = makeVox();
        arm.fill(0, 2, 5, 10, 0, 2, k.skinJ);
        arm.fill(0, 2, 2, 4, 0, 2, hide);
        arm.fill(-1, 3, 0, 1, -1, 3, k.skinJ);
        k.parts.armR.geometry = k.parts.armL.geometry = k.vg(arm, { x: -1.5 * u, y: -11 * u, z: -1.5 * u });
        const leg = () => {
          const v = makeVox();
          v.fill(0, 3, 4, 4, 0, 3, white);
          v.fill(0, 3, 0, 3, 0, 5, k.skinJ);
          return v;
        };
        k.parts.legR.geometry = k.vg(leg(), { x: -2 * u, y: -5 * u, z: -2.5 * u });
        k.parts.legL.geometry = k.vg(leg(), { x: -2 * u, y: -5 * u, z: -2.5 * u });
      },
      model(k, wear) {
        const { H, body, u } = withFace(k, wear), F = H.FRONT, g = geometry();
        H.loft(g, [[1.55, 3.05, 2.05, 0.45], [1.78, 3.08, 2.08, 0.45]], LEATHER);
        H.loft(g, [[2.05, 3.02, 2.02, 0.42], [2.28, 3.05, 2.05, 0.42]], LEATHER);
        H.slab(g, H.rect(-0.22, 0.22, 1.5, 1.85, 2.15, 0), F, 0.04, 1, "#e6b325", "#f4d56a", 0.45);
        H.slab(g, H.rect(-0.22, 0.22, 2.0, 2.35, 2.12, 0), F, 0.04, 1, "#e6b325", "#f4d56a", 0.45);
        const ribbon = (x0, y0, x1, y1) => {
          const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len * 0.95, ny = dx / len * 0.95;
          H.poly(g, [[x0 + nx, y0 + ny, 2.45], [x0 - nx, y0 - ny, 2.45], [x1 - nx, y1 - ny, 2.45], [x1 + nx, y1 + ny, 2.45]], LEATHER, F);
        };
        ribbon(-1.85, 7.6, 1.4, 2.05);
        ribbon(1.85, 7.6, -1.4, 2.05);
        H.slab(g, H.rect(-0.32, 0.32, 4.35, 5.05, 2.55, 0.06), F, 0.05, 1, "#e6b325", "#f6d56a", 0.7);
        body.torso = merge(body.torso, H.scaled(g, u));
        const boot = () => {
          const b = geometry();
          H.loft(b, [[-7, 1.5, 2.55, 0.32, 0, 0.55], [-6.5, 1.35, 2.2, 0.28, 0, 0.4]], "#3a2418");
          H.loft(b, [[-6.45, 1.28, 2.0, 0.3, 0, 0.35], [-5.1, 1.18, 1.3, 0.28, 0, 0.05], [-3.9, 1.22, 1.22, 0.28], [-2.85, 1.32, 1.28, 0.3]], LEATHER, [false, false]);
          for (let i = 0; i < 5; i++) {
            const y = -6.15 + i * 0.55;
            H.slab(b, H.rect(-0.07, 0.07, y, y + 0.05, 1.55, 0), F, 0.02, 1, LACE);
          }
          return H.scaled(b, u);
        };
        const worn = boot();
        body.leg = merge(body.leg, worn);
        body.legL = merge(body.legL, worn);
        return body;
      },
      club: (k) => ({ default: swordGeometry(k.h), rest: { x: 0.95, z: 0 }, carry: { x: 0.95, z: 0 } }),
      hatNodes(k) {
        BL.scene.addChild(k.parts.head, BL.scene.createNode({ position: { x: 0, y: 0, z: 0.02 }, geometry: hoodGeo() }));
      },
      extras(k) {
        const { createNode, addChild } = BL.scene;
        k.parts.dog = toshi(k);
        addChild(k.root, k.parts.dog);
        addChild(k.root, createNode({ geometry: cloakGeo(k) }));
        const dragon = createNode({ position: { x: 0.78, y: 1.02, z: 0.06 }, geometry: dragonGeo() });
        const flame = createNode({ position: { x: 0, y: 0.06, z: 0.34 }, rotation: { x: -Math.PI / 2, y: 0, z: 0 }, geometry: flameGeo() });
        addChild(dragon, flame);
        addChild(k.root, dragon);
        k.parts.torch = [flame];
      }
    }
  });
})();
