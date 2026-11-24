// The building kit for the 3D worlds: ground, water edge, plinth, trees, houses and
// vehicles. All of it is modelled in code, so there are no files to load.

import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const R = 12.5;
export const C = {
  moss: 0x7c8a5a, meadow: 0x98a26a, heath: 0x8b7f63, granite: 0x8e8c84, slate: 0x6f716e, snow: 0xf3efe6, sand: 0xcdbb95, road: 0x77746d,
  spruce: 0x3a5a48, spruce2: 0x4a6b52, birch: 0xb7a95a, trunk: 0x4c3a2c,
  wood: 0x8a5b3e, red: 0x9c3a2b, ochre: 0xc9973f, white: 0xe9e3d6, tar: 0x3a3430, roof: 0x3d3a38, sod: 0x6b7a4c,
  brick: 0xa65a3f, concrete: 0xc9c4b8, glass: 0x8fb0b4, steel: 0x9aa0a0, dark: 0x2e3431, plaster: 0xe8e0cf, yellow: 0xd3a32f, field: 0xb7ad6a, field2: 0x8e9a58, track: 0xa5523f, pitch: 0x6f8f55, hull: 0x2f3f46,
};

export const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export function noise(x: number, y: number) {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [smooth(0, 1, x - i), smooth(0, 1, y - j)];
  const a = lerp(hash(i, j), hash(i + 1, j), u);
  const b = lerp(hash(i, j + 1), hash(i + 1, j + 1), u);
  return lerp(a, b, v);
}
const fbm = (x: number, y: number) => noise(x, y) * 0.5 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.2;

export type P = [number, number];
export const toLine = (x: number, z: number, line: P[]) => {
  let best = 1e9;
  for (let i = 0; i < line.length - 1; i++) {
    const [[ax, az], [bx, bz]] = [line[i], line[i + 1]];
    const k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)));
    best = Math.min(best, Math.hypot(x - ax - k * (bx - ax), z - az - k * (bz - az)));
  }
  return best;
};

export type Pad = { x: number; z: number; r: number; y: number };
export type Mood = "kveld" | "sommer" | "host" | "vinter" | "natt";
export type Plan = { pads: Pad[]; fjord: P[]; roads: P[][]; peaks: number; sides?: number; mood?: Mood; forest?: number };

// Radius of the plinth at an angle: a circle, or a polygon with flat sides.
export function edgeAt(t: number, sides = 0) {
  if (!sides) return 1;
  const step = (Math.PI * 2) / sides;
  const k = ((t + step / 2) % step + step) % step - step / 2;
  return Math.cos(step / 2) / Math.cos(Math.abs(k) - step / 2);
}

export function heightOf(plan: Plan) {
  return (x: number, z: number) => {
    const d = Math.hypot(x, z) / R;
    let y = 1.05 + (fbm(x * 0.17 + 3, z * 0.17 + 7) - 0.5) * 1.5;
    const ridge = 1 - Math.abs(fbm(x * 0.16 + 9, z * 0.16) * 2 - 1);
    const back = smooth(-3.5, -9.5, z) * (1 - smooth(0.82, 0.99, d) * 0.55);
    y += back * (0.8 + ridge ** 2.2 * 6.4 * plan.peaks);
    for (const p of plan.pads) y = lerp(y, p.y, 1 - smooth(p.r * 0.72, p.r, Math.hypot(x - p.x, z - p.z)));
    y = lerp(-0.9, y, smooth(1.0, 2.9, toLine(x, z, plan.fjord)));
    return y;
  };
}

function colourAt(y: number, slope: number, x: number, z: number, plan: Plan, c: T.Color) {
  const n = fbm(x * 0.5, z * 0.5);
  const hex = toLine(x, z, plan.fjord) < 1.5 && y < 0.3 ? C.sand : y > 3.9 + n * 1.3 ? C.snow : slope > 0.9 || y > 2.9 + n ? (n > 0.5 ? C.granite : C.slate) : y > 1.9 + n ? C.heath : n > 0.5 ? C.meadow : C.moss;
  c.setHex(hex);
  if (plan.mood === "vinter" && hex !== C.granite && hex !== C.slate) c.setHex(n > 0.42 ? C.snow : 0xdfe4e4);
  if (plan.mood === "host" && (hex === C.meadow || hex === C.moss)) c.setHex(n > 0.5 ? 0xa8924f : 0x8b7f4c);
  if (plan.mood === "sommer" && (hex === C.meadow || hex === C.moss)) c.setHex(n > 0.5 ? 0x8f9f66 : 0x788e5c);
  if (plan.roads.some((r) => toLine(x, z, r) < 0.16)) c.setHex(C.road);
  c.offsetHSL(0, 0, (hash(x, z) - 0.5) * 0.028);
}

export function terrain(plan: Plan, h: (x: number, z: number) => number, small: boolean) {
  const [rings, segs] = small ? [60, 130] : [96, 220];
  const pos: number[] = [];
  const col: number[] = [];
  const c = new T.Color();
  const v = (a: number, b: number): [number, number, number] => {
    // The last ring drops straight down, so the model is cut clean like a section.
    const t = (b / segs) * Math.PI * 2 + (Math.min(a, rings - 1) % 2) * (Math.PI / segs);
    const r = (Math.min(a, rings - 1) / (rings - 1)) * (R - 0.02) * edgeAt(t, plan.sides);
    const [x, z] = [Math.cos(t) * r, Math.sin(t) * r];
    return [x, a === rings ? -0.9 : h(x, z), z];
  };
  for (let a = 0; a < rings; a++) {
    for (let b = 0; b < segs; b++) {
      const q = [v(a, b), v(a + 1, b), v(a + 1, b + 1), v(a, b + 1)];
      for (const tri of [[q[0], q[2], q[1]], [q[0], q[3], q[2]]]) {
        const [cx, cy, cz] = [0, 1, 2].map((i) => (tri[0][i] + tri[1][i] + tri[2][i]) / 3);
        colourAt(cy, Math.max(...tri.map((p) => p[1])) - Math.min(...tri.map((p) => p[1])), cx, cz, plan, c);
        // The cut side: earth under land, water under water. Both halves of a piece get the
        // same colour, or the rim turns into a row of triangles.
        if (a === rings - 1) c.setHex((q[0][1] + q[3][1]) / 2 > 0.03 ? 0x54463a : 0x24444c);
        for (const p of tri) {
          pos.push(...p);
          col.push(c.r, c.g, c.b);
        }
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 }));
  m.castShadow = m.receiveShadow = true;
  return m;
}

// Static things are merged into one mesh per look, so a whole town is a couple of draw calls.
export class Batch {
  solid: T.BufferGeometry[] = [];
  lit: T.BufferGeometry[] = [];
  private tint(g: T.BufferGeometry, hex: number) {
    const geo = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(geo.attributes)) if (k !== "position" && k !== "normal") geo.deleteAttribute(k);
    const c = new T.Color(hex);
    const n = geo.attributes.position.count;
    geo.setAttribute("color", new T.Float32BufferAttribute(new Array(n * 3).fill(0).map((_, i) => [c.r, c.g, c.b][i % 3]), 3));
    return geo;
  }
  put(g: T.BufferGeometry, hex: number, x = 0, y = 0, z = 0, ry = 0, into = this.solid) {
    const m = new T.Matrix4().makeRotationY(ry).setPosition(x, y, z);
    g.applyMatrix4(m);
    into.push(this.tint(g, hex));
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, hex: number, ry = 0) {
    this.put(new T.BoxGeometry(w, h, d), hex, x, y + h / 2, z, ry);
  }
  cyl(x: number, y: number, z: number, r: number, h: number, hex: number, top = r, seg = 16) {
    this.put(new T.CylinderGeometry(top, r, h, seg), hex, x, y + h / 2, z);
  }
  roof(x: number, y: number, z: number, w: number, d: number, rise: number, hex: number, ry = 0) {
    const s = new T.Shape([new T.Vector2(-w / 2, 0), new T.Vector2(w / 2, 0), new T.Vector2(0, rise)]);
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
    g.translate(0, 0, -d / 2);
    this.put(g, hex, x, y, z, ry);
  }
  // Rows of small lit windows on the long faces of a block.
  windows(x: number, y: number, z: number, w: number, h: number, d: number, ry: number, rows: number, cols: number) {
    const m = new T.Matrix4().makeRotationY(ry).setPosition(x, y, z);
    const v = new T.Vector3();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (hash(x + c, z + r + y) < 0.2) continue;
        for (const s of [1, -1]) {
          v.set(((c + 0.5) / cols - 0.5) * w * 0.9, ((r + 0.55) / rows) * h, (s * d) / 2 + s * 0.006).applyMatrix4(m);
          this.put(new T.BoxGeometry((w / cols) * 0.46, (h / rows) * 0.5, 0.012), 0xffcf8a, v.x, v.y, v.z, ry, this.lit);
        }
      }
    }
  }
  block(x: number, y: number, z: number, w: number, h: number, d: number, hex: number, ry = 0, rows = 0, cols = 0) {
    this.box(x, y, z, w, h, d, hex, ry);
    if (rows) this.windows(x, y, z, w, h, d, ry, rows, cols);
  }
  // A room seen from inside: the shell faces inward, so from outside it is invisible
  // and the building around it looks solid.
  room(x: number, y: number, z: number, w: number, h: number, d: number, wall: number, floor: number, ry = 0) {
    const shell = new T.BoxGeometry(w, h, d).scale(-1, 1, 1);
    this.put(shell, wall, x, y + h / 2, z, ry);
    this.box(x, y, z, w, 0.012, d, floor, ry);
  }
  lamp(x: number, y: number, z: number) {
    this.cyl(x, y, z, 0.012, 0.42, C.dark, 0.008, 6);
    this.put(new T.IcosahedronGeometry(0.026, 1), 0xffd9a0, x, y + 0.43, z, 0, this.lit);
  }
  bench(x: number, y: number, z: number, ry = 0) {
    this.box(x, y + 0.05, z, 0.26, 0.016, 0.08, C.wood, ry);
    this.box(x, y, z, 0.2, 0.05, 0.05, C.dark, ry);
  }
  bikes(x: number, y: number, z: number, n: number, hex: number[]) {
    for (let i = 0; i < n; i++) this.box(x + i * 0.06, y + 0.04, z, 0.018, 0.07, 0.16, hex[i % hex.length]);
  }
  parked(x: number, y: number, z: number, hex: number, ry = 0) {
    this.box(x, y + 0.03, z, 0.28, 0.08, 0.14, hex, ry);
    this.box(x, y + 0.11, z, 0.15, 0.06, 0.12, 0x31403f, ry);
  }
  // Posts and a rail that follow the ground.
  fence(ax: number, az: number, bx: number, bz: number, ground: (x: number, z: number) => number) {
    const n = Math.round(Math.hypot(bx - ax, bz - az) / 0.2);
    const point = (i: number): [number, number, number] => {
      const [x, z] = [lerp(ax, bx, i / n), lerp(az, bz, i / n)];
      return [x, ground(x, z) - 0.01, z];
    };
    for (let i = 0; i <= n; i++) {
      const [x, y, z] = point(i);
      this.box(x, y, z, 0.016, 0.1, 0.016, C.white);
      if (i === n) continue;
      const [nx, ny, nz] = point(i + 1);
      const rail = new T.BoxGeometry(Math.hypot(nx - x, ny - y, nz - z), 0.012, 0.012);
      rail.rotateZ(Math.atan2(ny - y, Math.hypot(nx - x, nz - z)));
      this.put(rail, C.white, (x + nx) / 2, (y + ny) / 2 + 0.08, (z + nz) / 2, -Math.atan2(nz - z, nx - x));
    }
  }
  // A plain timber house, the kind that stands along every Norwegian shore.
  house(x: number, y: number, z: number, wall: number, ry = 0, s = 1, roof = C.roof) {
    const [w, d, h] = [0.74 * s, 0.5 * s, 0.34 * s];
    this.box(x, y, z, w, h, d, wall, ry);
    this.roof(x, y + h, z, d + 0.08 * s, w + 0.1 * s, 0.26 * s, roof, ry + Math.PI / 2);
    this.windows(x, y + h * 0.1, z, w, h * 0.8, d, ry, 1, 3);
  }
  rorbu(x: number, y: number, z: number, ry: number, wall = C.red) {
    for (const [a, b] of [[-0.24, -0.16], [0.24, -0.16], [-0.24, 0.16], [0.24, 0.16]]) {
      const c = Math.cos(ry);
      const s = Math.sin(ry);
      this.cyl(x + a * c + b * s, y - 0.36, z - a * s + b * c, 0.022, 0.4, C.tar, 0.022, 6);
    }
    this.house(x, y, z, wall, ry, 0.82);
  }
  pine(x: number, y: number, z: number, s: number) {
    this.cyl(x, y, z, 0.03 * s, 0.14 * s, C.trunk, 0.024 * s, 5);
    const c = hash(x, z) > 0.5 ? C.spruce : C.spruce2;
    this.put(new T.ConeGeometry(0.2 * s, 0.34 * s, 6), c, x, y + 0.27 * s, z);
    this.put(new T.ConeGeometry(0.15 * s, 0.3 * s, 6), c, x, y + 0.45 * s, z);
    this.put(new T.ConeGeometry(0.09 * s, 0.26 * s, 6), c, x, y + 0.62 * s, z);
  }
  birch(x: number, y: number, z: number, s: number) {
    this.cyl(x, y, z, 0.022 * s, 0.34 * s, C.white, 0.016 * s, 5);
    this.put(new T.IcosahedronGeometry(0.17 * s, 1), C.birch, x, y + 0.44 * s, z);
  }
  person(x: number, y: number, z: number, hex: number) {
    this.cyl(x, y, z, 0.022, 0.1, C.dark, 0.022, 5);
    this.cyl(x, y + 0.09, z, 0.03, 0.09, hex, 0.026, 6);
    this.put(new T.IcosahedronGeometry(0.022, 1), 0xd9b394, x, y + 0.205, z);
  }
  meshes(into: T.Group, glow = 0.9) {
    if (this.solid.length) {
      const m = new T.Mesh(mergeGeometries(this.solid), new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.82 }));
      m.castShadow = m.receiveShadow = true;
      into.add(m);
    }
    if (this.lit.length) into.add(new T.Mesh(mergeGeometries(this.lit), new T.MeshStandardMaterial({ vertexColors: true, emissive: 0xffb45e, emissiveIntensity: glow, roughness: 0.4 })));
  }
}

export const part = (geo: T.BufferGeometry, hex: number) => {
  const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: hex, flatShading: true, roughness: 0.6 }));
  return m;
};

export function trees(b: Batch, h: (x: number, z: number) => number, plan: Plan, count: number) {
  let n = 0;
  for (let i = 0; n < count && i < 9000; i++) {
    const [a, r] = [hash(i, 2) * Math.PI * 2, Math.sqrt(hash(i, 5)) * (R - 0.5)];
    const [x, z] = [Math.cos(a) * r, Math.sin(a) * r];
    const y = h(x, z);
    if (Math.hypot(x, z) > R * edgeAt(a, plan.sides) - 0.3 || y < 0.55 || y > 2.6 || fbm(x * 0.34 + 2, z * 0.34) < 0.47) continue;
    if (plan.pads.some((p) => Math.hypot(x - p.x, z - p.z) < p.r * 0.92) || plan.roads.some((l) => toLine(x, z, l) < 0.34)) continue;
    const s = 0.75 + hash(i, 9) * 0.6;
    if (hash(i, 3) > (plan.mood === "host" ? 0.45 : 0.84) && y < 1.5) b.birch(x, y - 0.02, z, s);
    else b.pine(x, y - 0.02, z, s);
    n++;
  }
}

export function plinth(sides = 0) {
  const g = new T.Group();
  let y = -0.9;
  for (const [h, hex] of [[0.5, 0x54463a], [0.34, 0x74685a], [0.9, 0xa49a88], [0.12, 0xd8cfbd]] as [number, number][]) {
    const m = new T.Mesh(new T.CylinderGeometry(R, R, h, sides || 128, 1, false), new T.MeshStandardMaterial({ color: hex, roughness: 0.85 }));
    m.position.y = y - h / 2;
    if (sides) m.rotation.y = Math.PI / 2;
    m.castShadow = true;
    g.add(m);
    y -= h;
  }
  return g;
}

export function turbine(b: Batch, into: T.Group, spin: T.Object3D[], x: number, y: number, z: number, ry: number) {
  b.cyl(x, y, z, 0.05, 2.3, 0xe8e6df, 0.022, 8);
  const hub = new T.Group();
  hub.position.set(x, y + 2.32, z);
  hub.rotation.y = ry;
  hub.position.x += Math.sin(ry) * 0.06;
  hub.position.z += Math.cos(ry) * 0.06;
  const rotor = new T.Group();
  rotor.rotation.z = x;
  for (let i = 0; i < 3; i++) {
    const blade = part(new T.BoxGeometry(0.03, 0.92, 0.012), 0xf0eee7);
    blade.geometry.translate(0, 0.46, 0);
    blade.rotation.z = (i / 3) * Math.PI * 2;
    rotor.add(blade);
  }
  hub.add(rotor);
  into.add(hub);
  spin.push(rotor);
}

export function helicopter(hex: number) {
  const g = new T.Group();
  const body = part(new T.SphereGeometry(0.2, 12, 8), hex);
  body.scale.set(1.5, 0.82, 0.8);
  const boom = part(new T.CylinderGeometry(0.02, 0.05, 0.55, 6), hex);
  boom.rotation.z = Math.PI / 2 - 0.08;
  boom.position.set(-0.42, 0.04, 0);
  const fin = part(new T.BoxGeometry(0.1, 0.13, 0.015), 0xf1efe8);
  fin.position.set(-0.68, 0.1, 0);
  const skid = part(new T.BoxGeometry(0.5, 0.015, 0.25), C.dark);
  skid.position.y = -0.2;
  const rotor = new T.Group();
  rotor.position.y = 0.2;
  for (const r of [0, Math.PI / 2]) {
    const b = part(new T.BoxGeometry(1.15, 0.008, 0.035), C.dark);
    b.rotation.y = r;
    rotor.add(b);
  }
  g.add(body, boom, fin, skid, rotor);
  return { g, rotor };
}

export function ferry(hex: number) {
  const g = new T.Group();
  const hull = part(new T.BoxGeometry(1.1, 0.14, 0.32), hex);
  hull.position.y = 0.07;
  const deck = part(new T.BoxGeometry(0.7, 0.14, 0.26), 0xeee9dd);
  deck.position.y = 0.21;
  const top = part(new T.BoxGeometry(0.26, 0.1, 0.18), 0xeee9dd);
  top.position.y = 0.33;
  g.add(hull, deck, top);
  return g;
}

export function car(hex: number, stripe?: number) {
  const g = new T.Group();
  const body = part(new T.BoxGeometry(0.3, 0.13, 0.15), hex);
  body.position.y = 0.09;
  g.add(body);
  if (stripe) {
    const s = part(new T.BoxGeometry(0.305, 0.03, 0.155), stripe);
    s.position.y = 0.09;
    g.add(s);
  }
  return g;
}

// Moves something along a road and back, turning at each end.
export function along(line: P[], u: number) {
  const seg = line.slice(1).map((p, i) => Math.hypot(p[0] - line[i][0], p[1] - line[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  const pp = ((u % 2) + 2) % 2;
  let d = (pp < 1 ? pp : 2 - pp) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const k = d / seg[i];
      const [a, b] = [line[i], line[i + 1]];
      return { x: lerp(a[0], b[0], k), z: lerp(a[1], b[1], k), ry: -Math.atan2(b[1] - a[1], b[0] - a[0]) + (pp < 1 ? 0 : Math.PI) };
    }
    d -= seg[i];
  }
  return { x: line[0][0], z: line[0][1], ry: 0 };
}

export type Life = (t: number) => void;
export type Ctx = { world: T.Group; b: Batch; h: (x: number, z: number) => number; plan: Plan; life: Life[] };

