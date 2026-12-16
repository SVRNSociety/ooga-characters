(() => {
  "use strict";
  const BL = window.BL;
  const { makeVox, voxelGeometry, merge, geometry } = BL.models;
  const GOLD = "#d4a017", GOLD_HI = "#f4d56a", GOLD_DK = "#8a6910", GRIP = "#5a3a1a";
  const LASH = "#3a1c10", BROW = "#8a4e28", PAINT = "#c4382a";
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
        const th = 0.0028 + 0.0008 * arch;
        const y = 4.7 + 0.62 * arch, x = s * (1.05 + t * 1.2);
        top.push([x, y + th * 0.35, z]);
        bot.push([x, y - th * 0.65, z]);
      }
      H.slab(g, top.concat(bot.reverse()), F, 0.005, 1, BROW, "#4a2814");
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
    H.slab(g, H.rect(-1.05, 1.05, 0.62, 1.55, z - 0.04, 0.06), F, 0.06, 1, SKIN);
    H.slab(g, [[0, 1.24, z], [-0.24, 1.44, z], [-0.58, 1.3, z], [-0.86, 1.12, z], [-0.32, 1.06, z]], F, 0.045, 1, LIP, LIP_DK);
    H.slab(g, [[0, 1.24, z], [0.32, 1.06, z], [0.86, 1.12, z], [0.58, 1.3, z], [0.24, 1.44, z]], F, 0.045, 1, LIP, LIP_DK);
    H.slab(g, [[-0.8, 1.1, z + 0.01], [-0.42, 0.74, z + 0.01], [0, 0.64, z + 0.01], [0.42, 0.74, z + 0.01], [0.8, 1.1, z + 0.01], [0, 1.18, z + 0.01]], F, 0.05, 1, LIP, LIP_LT);
    H.slab(g, H.rect(-2.9, -2.48, 2.55, 2.98, z + 0.03, 0.05), F, 0.05, 1, "#120c09");
    H.slab(g, H.rect(-1.08, -0.96, 1.34, 1.46, z + 0.02, 0), F, 0.022, 1, MOLE);
    for (let i = 0; i < 3; i++) {
      const y = 2.42 - i * 0.34;
      H.slab(g, [[1.55, y - 0.1, 3.05], [2.7, y + 0.04, 3.05], [2.7, y - 0.08, 3.05], [1.55, y - 0.22, 3.05]], F, 0.03, 1, PAINT, "#8e1a12");
    }
    return g;
  };

  const hairFront = () => {
    const H = BL.heroBody, g = geometry(), DK = "#4a2c1c", MID = "#5a3522", CAR = "#c99a62", HI = "#b9824e";
    const strand = (pts, w, color) => H.loft(g, pts.map((p) => [p[1], w, w * 0.55, w * 0.32, p[0], p[2]]), color);
    for (const side of [-1, 1]) {
      const s = side;
      for (const [x0, x1, col] of [[0.4, 0.98, DK], [1.08, 1.6, MID], [1.7, 2.2, CAR], [2.28, 2.78, DK]]) {
        const cx = s * (x0 + x1) / 2, w = (x1 - x0) * 0.42;
        H.loft(g, [[7.08, w, 0.18, w * 0.36, cx, 1.9], [7.36, w * 0.72, 0.14, w * 0.3, cx * 0.8, 1.66], [7.55, w * 0.46, 0.1, w * 0.24, cx * 0.62, 1.46]], col);
      }
      const locks = [
        [DK, [0.32, 6.5, 2.38], [3.3, 5.1, 3.02], [2.55, 2.5, 3.2], [3.45, -1.6, 3.08]],
        [CAR, [0.82, 6.6, 2.3], [3.8, 4.95, 3.08], [2.95, 2.4, 3.24], [3.85, -1.75, 3.12]],
        [MID, [0.48, 6.42, 2.46], [2.7, 5.15, 2.98], [3.55, 2.55, 3.16], [2.5, -1.45, 3.06]],
        [HI, [1.12, 6.58, 2.26], [3.05, 4.9, 3.04], [3.9, 2.35, 3.22], [2.9, -1.85, 3.1]],
        [DK, [0.62, 6.48, 2.42], [3.55, 5.0, 3.1], [2.7, 1.15, 3.18], [3.6, -1.5, 3.14]],
        [MID, [0.98, 6.52, 2.34], [2.85, 5.05, 3.0], [3.7, 1.05, 3.2], [2.65, -1.7, 3.08]]
      ];
      for (const [col, a, b, c, d] of locks) strand([a, b, c, d].map(([x, y, z]) => [s * x, y, z]), 0.16, col);
    }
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
    const hair = H.scaled(hairFront(), u);
    body.headOpen = merge(stock.headOpen, H.scaled(facePaint(false), u), hair);
    body.headClosed = merge(stock.headClosed, H.scaled(facePaint(true), u), hair);
    return { H, body, u };
  };

  const CU = 0.025;
  const CP = ["#e8d2ae", "#d2b48a", "#b89068", "#5c4030", "#3e291c", "#ffffff", "#4eb6e8", "#0c0c0c", "#ffffff", "#e7a0b0", "#fbf4e8"];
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
  const rgb = BL.math.hexToRgb, RED_R = rgb(RED), LINE_R = rgb("#6a090c");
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
  const cloakGeo = (k) => {
    const g = geometry(), hem = -k.legH + 0.05, neck = 0.5 * k.h - 0.02, open = 0.58, n = 14;
    const a0 = Math.PI / 2 + open, a1 = Math.PI / 2 + Math.PI * 2 - open;
    const rings = [[0.56, 0.36, hem, 0], [0.52, 0.34, hem * 0.45, 0], [0.48, 0.32, 0.16, 0], [0.46, 0.3, 0.36, 0], [0.46, 0.3, 0.48, 0], [0.44, 0.28, neck, 0]];
    arc(g, rings, a0, a1, n, 0, RED_R, LINE_R);
    arc(g, rings, a0, a1, n, 0.012, LINE_R, null);
    arc(g, [[0.47, 0.35, hem + 0.008, 0], [0.45, 0.33, hem + 0.03, 0]], a0, a1, n, -0.003, LINE_R, null);
    return g;
  };
  const hoodGeo = () => {
    const g = geometry(), open = 0.84, n = 12;
    const a0 = Math.PI / 2 + open, a1 = Math.PI / 2 + Math.PI * 2 - open;
    const rings = [[0.46, 0.28, -0.12, -0.02], [0.44, 0.28, 0.0, -0.03], [0.4, 0.3, 0.12, -0.05], [0.38, 0.3, 0.24, -0.05], [0.36, 0.28, 0.36, -0.04], [0.22, 0.2, 0.48, -0.03], [0.04, 0.04, 0.58, -0.02]];
    arc(g, rings, a0, a1, n, 0, RED_R, LINE_R);
    arc(g, rings, a0, a1, n, 0.012, LINE_R, null);
    return g;
  };
  BL.characters.add({
    handle: "SVRNSociety",
    display: "Humble Warrior",
    joined: 1795200111,
    lastCommit: 1795200111,
    look: { build: "slim", skin: "#e9b99a", hair: "#5a3522", eyeColor: "#1fae5b", face: "nose", height: 1.12, noBrow: true, wideEyes: true, noFlaps: true },
    voice: { poke: "You are loved.", idle: ["Stay humble, stack sats.", "SVRN under God, not man."] },
    dress: {
      torso(k, v) {
        const white = k.color(CLOTH), skin = k.P.skin;
        v.fill(0, 8, 0, 3, 0, 5, white);
        v.fill(1, 7, 4, 7, 1, 4, white);
        v.fill(2, 6, 7, 7, 4, 5, skin);
      },
      gear(k) {
        const u = k.u, hide = k.color(LEATHER);
        const arm = makeVox();
        arm.fill(0, 2, 5, 10, 0, 2, k.skinJ);
        arm.fill(0, 2, 2, 4, 0, 2, hide);
        arm.fill(-1, 3, 0, 1, -1, 3, k.skinJ);
        k.parts.armR.geometry = k.parts.armL.geometry = k.vg(arm, { x: -1.5 * u, y: -11 * u, z: -1.5 * u });
        const leg = () => {
          const v = makeVox();
          v.fill(0, 3, 4, 4, 0, 3, k.color("#ffffff"));
          v.fill(0, 3, 0, 3, 0, 5, k.skinJ);
          return v;
        };
        k.parts.legR.geometry = k.vg(leg(), { x: -2 * u, y: -5 * u, z: -2.5 * u });
        k.parts.legL.geometry = k.vg(leg(), { x: -2 * u, y: -5 * u, z: -2.5 * u });
      },
      model(k, wear) {
        const { H, body, u } = withFace(k, wear), F = H.FRONT, g = geometry();
        H.loft(g, [[1.45, 2.95, 1.95, 0.4], [1.68, 2.98, 1.98, 0.4]], LEATHER);
        H.loft(g, [[2.05, 2.95, 1.95, 0.38], [2.28, 2.98, 1.98, 0.38]], LEATHER);
        H.slab(g, H.rect(-0.28, 0.28, 1.48, 1.72, 2.2, 0), F, 0.035, 1, "#e6b325", "#f4d56a", 0.5);
        H.slab(g, H.rect(-0.28, 0.28, 2.02, 2.26, 2.18, 0), F, 0.035, 1, "#e6b325", "#f4d56a", 0.5);
        const ribbon = (x0, y0, x1, y1) => {
          const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len * 0.32, ny = dx / len * 0.32;
          H.poly(g, [[x0 + nx, y0 + ny, 2.5], [x0 - nx, y0 - ny, 2.5], [x1 - nx, y1 - ny, 2.5], [x1 + nx, y1 + ny, 2.5]], LEATHER, F);
        };
        ribbon(-1.55, 7.5, 1.2, 1.7);
        ribbon(1.55, 7.5, -1.2, 1.7);
        H.slab(g, H.rect(-0.22, 0.22, 4.45, 4.9, 2.58, 0.04), F, 0.04, 1, "#e6b325", "#f6d56a", 0.75);
        body.torso = merge(body.torso, H.scaled(g, u));
        const shorts = H.scaled(H.loft(geometry(), [[0.05, 1.42, 1.55, 0.32], [-0.25, 1.5, 1.62, 0.34], [-1.15, 1.38, 1.48, 0.3], [-1.45, 1.22, 1.32, 0.28]], "#ffffff"), u);
        const boot = () => {
          const b = geometry(), SOLE = "#1a100c", VAMP = "#3a2618", SHAFT = "#5c3824", CUFF = "#c4a06a", LACE = "#120c08";
          H.loft(b, [[-7.48, 1.38, 2.4, 0.16, 0, 0.82], [-6.82, 1.34, 2.15, 0.14, 0, 0.78]], SOLE);
          H.loft(b, [[-6.92, 0.52, 0.4, 0.14, 0, 2.72], [-6.5, 1.34, 1.95, 0.26, 0, 1.02], [-5.82, 1.26, 1.5, 0.24, 0, 0.32], [-5.42, 1.1, 1.18, 0.2, 0, 0.1]], VAMP);
          H.loft(b, [[-5.38, 1.02, 1.12, 0.18, 0, 0.1], [-4.55, 1.08, 1.16, 0.18, 0, 0.1], [-3.72, 1.14, 1.22, 0.2, 0, 0.12]], SHAFT, [false, false]);
          H.loft(b, [[-3.72, 1.14, 1.22, 0.16, 0, 0.12], [-3.46, 1.32, 1.42, 0.14, 0, 0.16]], CUFF, [false, false]);
          for (let i = 0; i < 4; i++) {
            const y = -5.12 + i * 0.38;
            H.slab(b, [[-0.3, y, 1.4], [0.3, y + 0.2, 1.52], [0.18, y + 0.28, 1.52], [-0.4, y + 0.08, 1.4]], F, 0.03, 1, LACE);
            H.slab(b, [[0.3, y + 0.02, 1.44], [-0.3, y + 0.22, 1.56], [-0.18, y + 0.3, 1.56], [0.4, y + 0.1, 1.44]], F, 0.03, 1, LACE);
          }
          H.slab(b, [[-0.22, -6.35, 2.95], [0.22, -6.15, 3.08], [0.12, -6.08, 3.08], [-0.3, -6.28, 2.95]], F, 0.025, 1, LACE);
          H.slab(b, [[0.22, -6.34, 2.98], [-0.22, -6.14, 3.1], [-0.12, -6.07, 3.1], [0.3, -6.27, 2.98]], F, 0.025, 1, LACE);
          return H.scaled(b, u);
        };
        const worn = boot();
        body.leg = merge(body.leg, shorts, worn);
        body.legL = merge(body.legL, shorts, worn);
        return body;
      },
      club: (k) => ({ default: swordGeometry(k.h), rest: { x: 0.72, z: 0.35 }, carry: { x: 0.72, z: 0.35 } }),
      hatNodes(k) {
        BL.scene.addChild(k.parts.head, BL.scene.createNode({ position: { x: 0, y: 0, z: 0 }, geometry: hoodGeo() }));
      },
      extras(k) {
        const { createNode, addChild } = BL.scene;
        k.parts.dog = toshi(k);
        addChild(k.root, k.parts.dog);
        addChild(k.root, createNode({ geometry: cloakGeo(k) }));
      }
    }
  });
})();
