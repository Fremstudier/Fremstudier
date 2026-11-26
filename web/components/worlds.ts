// Every world on Frem. Each one is a place with its own shape, season and light,
// built from the kit in worldKit.ts: the front page shows many kinds of study, and
// each subject group gets a world of its own.

import * as T from "three";
import { along, Batch, C, car, ferry, helicopter, hash, lerp, part, smooth, turbine, type Ctx, type Plan } from "./worldKit";

const P_NORGE_HELSE = {
  norge: <Plan>{
    fjord: [[0.2, 14], [0.9, 9], [-0.2, 5], [0.7, 1.4]],
    roads: [[[-8, 1], [-5, -0.4], [-1.2, 0], [3, 0.6], [6.5, 1], [9.5, 1.4]], [[3, 0.6], [3.4, 3.2], [4, 6.6]], [[-1.2, 0], [-2.5, 3.2], [-3, 6.2]], [[-1.2, 0], [-1, -2]], [[3, 0.6], [4.2, -1]]],
    pads: [{ x: -1.2, z: -3.4, r: 3.1, y: 1 }, { x: 4.8, z: -2.2, r: 2.9, y: 1 }, { x: 4.2, z: 6.2, r: 2.5, y: 0.34 }, { x: -6.3, z: 3, r: 3.1, y: 0.9 }, { x: -3.2, z: 6.7, r: 1.8, y: 0.34 }, { x: -6.1, z: -2.8, r: 2.2, y: 1.1 }, { x: 8.2, z: 2.2, r: 2.9, y: 0.95 }, { x: -4.6, z: 6, r: 1.5, y: 0.5 }, { x: -10.1, z: -1.7, r: 1.5, y: 1.5 }],
    peaks: 1,
  },
  helse: <Plan>{
    fjord: [[-0.4, 14], [-1.4, 9.5], [-2.8, 6.5], [-5.4, 4.6]],
    roads: [[[9.5, 3.4], [6, 2.4], [2.4, 3.2], [-1, 3.4], [-3.4, 2.2], [-6.2, 1.4]], [[2.4, 3.2], [2, 0.4]], [[6, 2.4], [6.4, 5.8]], [[-3.4, 2.2], [-3.8, -1]]],
    pads: [{ x: 1.6, z: -2.4, r: 4.3, y: 1 }, { x: 6.8, z: 6.4, r: 2.4, y: 0.9 }, { x: -5.4, z: -1.6, r: 2.7, y: 1 }, { x: 7.2, z: -1.4, r: 2.1, y: 1.05 }, { x: -1.6, z: 7, r: 1.6, y: 0.34 }],
    peaks: 0.8,
  },
};


function norge({ world, b, h, plan, life }: Ctx) {
  // Campus: brick halls around a green, with a tower and a library
  const [cx, cy, cz] = [-1.2, 1, -3.4];
  b.box(cx - 1.5, cy, cz - 0.7, 1.5, 0.8, 0.7, C.brick, 0.1);
  b.windows(cx - 1.5, cy, cz - 0.7, 1.5, 0.8, 0.7, 0.1, 3, 8);
  b.roof(cx - 1.5, cy + 0.8, cz - 0.7, 0.78, 1.56, 0.26, C.roof, 0.1 + Math.PI / 2);
  b.box(cx + 0.7, cy, cz - 0.9, 1.7, 0.95, 0.66, C.brick, -0.08);
  b.windows(cx + 0.7, cy, cz - 0.9, 1.7, 0.95, 0.66, -0.08, 4, 9);
  b.roof(cx + 0.7, cy + 0.95, cz - 0.9, 0.74, 1.76, 0.26, C.roof, -0.08 + Math.PI / 2);
  b.box(cx - 0.3, cy, cz - 1.5, 0.46, 1.9, 0.46, C.brick);
  b.windows(cx - 0.3, cy, cz - 1.5, 0.46, 1.9, 0.46, 0, 6, 2);
  b.put(new T.ConeGeometry(0.36, 0.5, 4), 0x4f6f66, cx - 0.3, cy + 2.15, cz - 1.5, Math.PI / 4);
  b.box(cx - 0.1, cy, cz + 0.9, 1.4, 0.5, 0.8, C.glass, 0.04);
  b.box(cx - 0.1, cy + 0.5, cz + 0.9, 1.46, 0.05, 0.86, C.concrete, 0.04);
  for (const [dx, dz, c] of [[-0.5, 0.1, C.red], [0.2, -0.1, C.ochre], [0.5, 0.2, 0x4f6f66], [-0.1, 0.25, C.white]] as [number, number, number][]) b.person(cx + dx, cy, cz + dz, c);

  // Hospital: a pale block with wings and a landing pad on the roof
  const [hx, hy, hz] = [4.8, 1, -2.2];
  b.box(hx, hy, hz, 1.1, 1.5, 0.8, C.plaster, -0.2);
  b.windows(hx, hy, hz, 1.1, 1.5, 0.8, -0.2, 6, 6);
  b.box(hx + 0.2, hy, hz + 1, 1.6, 0.7, 0.56, C.plaster, -0.2);
  b.windows(hx + 0.2, hy, hz + 1, 1.6, 0.7, 0.56, -0.2, 3, 9);
  b.cyl(hx, hy + 1.5, hz, 0.34, 0.03, C.dark, 0.34, 20);
  b.cyl(hx, hy + 1.53, hz, 0.25, 0.005, 0xe9e3d6, 0.25, 20);

  // Harbour: rorbuer on stilts, a quay, and a research ship alongside
  [[3.1, 7, 1.57], [3.1, 6.3, 1.57], [3.15, 5.6, 1.5]].forEach(([x, z, r], i) => b.rorbu(x, 0.44, z, r, i === 1 ? C.ochre : C.red));
  [[4.4, 5.5, C.white], [5, 6.1, C.red], [4.6, 6.8, C.ochre], [5.5, 7, C.white]].forEach(([x, z, c], i) => b.house(x, 0.34, z, c, i * 0.5, 1));
  b.box(3.05, 0.3, 4.6, 0.3, 0.05, 1.2, C.tar);
  // Fish farm: rings out on the water, the coast's biggest workplace after the oil
  for (const [x, z] of [[-0.6, 7.6], [0.3, 8.4], [-0.3, 9.4], [0.7, 10.2]]) {
    const ring = new T.Mesh(new T.TorusGeometry(0.34, 0.016, 6, 28), new T.MeshStandardMaterial({ color: 0x2a2f2e, roughness: 0.6 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, 0.04, z);
    world.add(ring);
  }

  // Farm: red barn, white house, strips of field
  const [fx, fy, fz] = [-6.3, 0.9, 3];
  b.box(fx - 0.2, fy, fz - 0.9, 1.05, 0.46, 0.6, C.red, 0.3);
  b.roof(fx - 0.2, fy + 0.46, fz - 0.9, 0.68, 1.14, 0.34, C.roof, 0.3 + Math.PI / 2);
  b.house(fx + 1, fy, fz - 1, C.white, 0.2, 1.1);
  for (let i = 0; i < 5; i++) b.box(fx + 0.1, fy - 0.03, fz + 0.1 + i * 0.42, 2.8, 0.04, 0.36, i % 2 ? C.field : C.field2, 0.3);
  for (let i = 0; i < 9; i++) b.put(new T.IcosahedronGeometry(0.05, 1), 0xece6d8, fx - 1.8 + hash(i, 1) * 1, fy + 0.07, fz + hash(i, 2) * 2);

  // Culture house: a pale wedge running down into the fjord
  const wedge = new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-1.3, 0), new T.Vector2(1.3, 0), new T.Vector2(0.5, 0.86), new T.Vector2(-0.2, 0.64)]), { depth: 1.2, bevelEnabled: false });
  wedge.translate(0, 0, -0.6);
  b.put(wedge, 0xeae5da, -3.2, 0.32, 6.7, 1.3);
  b.box(-3.1, 0.34, 6.8, 0.5, 0.74, 0.5, C.glass, 1.3);

  // Sport: a running track with a pitch inside, and a small ski jump behind
  const [sx, sy, sz] = [-6.1, 1.1, -2.8];
  const track = new T.Shape();
  track.absarc(-0.6, 0, 0.85, Math.PI / 2, -Math.PI / 2, false);
  track.absarc(0.6, 0, 0.85, -Math.PI / 2, Math.PI / 2, false);
  b.put(new T.ExtrudeGeometry(track, { depth: 0.02, bevelEnabled: false }).rotateX(Math.PI / 2), C.track, sx, sy + 0.03, sz, 0.4);
  b.box(sx, sy + 0.02, sz, 1.8, 0.02, 1, C.pitch, 0.4);

  // Building site: a crane over a tower going up
  const [kx, ky, kz] = [8.2, 0.95, 2.2];
  b.box(kx, ky, kz, 0.76, 1.2, 0.6, C.concrete, 0.2);
  for (let i = 0; i < 5; i++) b.box(kx, ky + 1.2 + i * 0.13, kz, 0.76, 0.03, 0.6, C.concrete, 0.2);
  b.box(kx - 0.7, ky, kz + 0.4, 0.07, 2.5, 0.07, C.yellow);
  b.box(kx - 0.46, ky + 2.42, kz + 0.4, 1.9, 0.05, 0.05, C.yellow);

  // Wind on the western ridge
  const spin: T.Object3D[] = [];
  for (const [x, z] of [[-10.2, -2.4], [-9.4, -4.4], [-10.6, 0.2], [-8.2, -6.2]]) turbine(b, world, spin, x, h(x, z) - 0.05, z, 0.9);
  life.push((t) => spin.forEach((s) => (s.rotation.z += 0.012 + Math.sin(t) * 0.002)));

  // Observatory on the high ground
  const [ox, oz] = [4.8, -8.3];
  const oy = h(ox, oz) - 0.05;
  b.cyl(ox, oy, oz, 0.34, 0.34, 0xe9e3d6, 0.34, 18);
  b.put(new T.SphereGeometry(0.34, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xdcd8cc, ox, oy + 0.34, oz);

  // A ferry working the fjord and a small plane heading out
  const boat = ferry(0x24404a);
  world.add(boat);
  const route = (t: number): [number, number] => {
    const u = (Math.sin(t * 0.09) + 1) / 2;
    return [lerp(-0.5, -0.1, u), lerp(11.8, 10.4, u)];
  };
  life.push((t) => sail(boat, route, t));
  const road = plan.roads[0];
  const van = car(0xe9e3d6, 0x2f5f55);
  world.add(van);
  life.push((t) => {
    const p = along(road, t * 0.022);
    van.position.set(p.x, h(p.x, p.z) + 0.01, p.z);
    van.rotation.y = p.ry;
  });

  norgeDetail({ world, b, h, plan, life });

  // Lookout with a cairn and one small walker, the only person with a view
  const [lx, lz] = [-3.7, -6.1];
  const ly = h(lx, lz) - 0.02;
  for (const [s, y] of [[0.13, 0.06], [0.1, 0.17], [0.065, 0.26]]) b.put(new T.IcosahedronGeometry(s, 0), C.slate, lx, ly + y, lz);
  b.person(lx + 0.34, ly, lz + 0.1, 0xb5523a);
}

function helse({ world, b, h, plan, life }: Ctx) {
  // University hospital: tower, long wards, glass spine and a landing pad
  const [x, y, z] = [1.6, 1, -2.4];
  b.box(x, y, z, 2, 2.3, 1.1, C.plaster, -0.14);
  b.windows(x, y, z, 2, 2.3, 1.1, -0.14, 9, 12);
  b.box(x - 2.3, y, z + 0.9, 2.3, 1, 0.8, C.plaster, 0.1);
  b.windows(x - 2.3, y, z + 0.9, 2.3, 1, 0.8, 0.1, 4, 13);
  b.box(x + 2.2, y, z + 0.8, 2, 1.2, 0.8, C.plaster, -0.3);
  b.windows(x + 2.2, y, z + 0.8, 2, 1.2, 0.8, -0.3, 5, 11);
  b.box(x, y, z + 1.3, 1.5, 0.7, 0.9, C.glass, -0.14);
  b.box(x, y + 0.7, z + 1.3, 1.6, 0.05, 1, C.concrete, -0.14);
  b.box(x + 1, y, z - 1.5, 1.5, 1.5, 0.8, C.concrete, -0.14);
  b.windows(x + 1, y, z - 1.5, 1.5, 1.5, 0.8, -0.14, 6, 9);
  // Landing pad on the tower
  b.cyl(x - 0.4, y + 2.3, z, 0.42, 0.04, C.dark, 0.42, 24);
  b.cyl(x - 0.4, y + 2.34, z, 0.34, 0.004, 0xeae5da, 0.34, 24);
  b.cyl(x - 0.4, y + 2.345, z, 0.3, 0.004, C.dark, 0.3, 24);
  // Entrance canopy and people arriving
  b.box(x + 0.1, y + 0.32, z + 2, 1.4, 0.04, 0.5, C.concrete, -0.14);
  for (let i = 0; i < 8; i++) b.person(x - 0.7 + i * 0.26, y, z + 2.45 + hash(i, 4) * 0.3, i % 3 === 0 ? 0x5f9186 : i % 3 === 1 ? 0xe9e3d6 : 0x8a4a3a);

  // Medical research: a lab with a long glass side
  const [lx, ly, lz] = [7.2, 1.05, -1.4];
  b.box(lx, ly, lz, 1.7, 0.85, 0.9, C.glass, 0.3);
  b.box(lx, ly + 0.85, lz, 1.76, 0.05, 0.96, C.concrete, 0.3);
  b.box(lx, ly + 0.9, lz, 0.6, 0.16, 0.4, C.steel, 0.3);
  for (const [dx, dz] of [[-0.7, 0.3], [-0.4, -0.3]]) b.cyl(lx + dx, ly + 0.9, lz + dz, 0.05, 0.3, C.steel, 0.05, 8);

  // Nursing home in timber with a garden, and people out walking
  const [nx, ny, nz] = [-5.4, 1, -1.6];
  b.box(nx - 0.5, ny, nz - 0.2, 1.7, 0.42, 0.56, C.ochre, 0.3);
  b.windows(nx - 0.5, ny, nz - 0.2, 1.7, 0.42, 0.56, 0.3, 1, 8);
  b.roof(nx - 0.5, ny + 0.42, nz - 0.2, 0.62, 1.76, 0.22, C.roof, 0.3 + Math.PI / 2);
  b.box(nx + 0.5, ny, nz + 0.8, 1.5, 0.42, 0.56, C.white, 0.3);
  b.windows(nx + 0.5, ny, nz + 0.8, 1.5, 0.42, 0.56, 0.3, 1, 7);
  b.roof(nx + 0.5, ny + 0.42, nz + 0.8, 0.62, 1.56, 0.22, C.roof, 0.3 + Math.PI / 2);
  for (let i = 0; i < 6; i++) b.person(nx - 1 + hash(i, 7) * 1.8, ny, nz + 0.8 + hash(i, 8) * 0.9, i % 2 ? 0x8a9a7c : 0x5f9186);
  for (let i = 0; i < 6; i++) b.birch(nx - 1.4 + i * 0.5, ny, nz + 1.8, 0.9);

  // The local health centre and pharmacy with a green cross, by the shore
  const [mx, my, mz] = [6.8, 0.9, 6.4];
  b.box(mx, my, mz, 1.1, 0.46, 0.7, C.white, -0.4);
  b.windows(mx, my, mz, 1.1, 0.46, 0.7, -0.4, 2, 6);
  b.roof(mx, my + 0.46, mz, 0.76, 1.16, 0.26, C.roof, -0.4 + Math.PI / 2);
  b.box(mx - 1.1, my, mz + 0.5, 0.56, 0.36, 0.46, C.red, -0.4);
  b.roof(mx - 1.1, my + 0.36, mz + 0.5, 0.52, 0.62, 0.2, C.roof, -0.4 + Math.PI / 2);
  b.box(mx - 1.1, my + 0.42, mz + 0.74, 0.16, 0.05, 0.02, 0x3f8f5f, -0.4);
  b.box(mx - 1.1, my + 0.37, mz + 0.74, 0.05, 0.16, 0.02, 0x3f8f5f, -0.4);
  [[4.6, 6.4, C.red], [4.2, 5.4, C.white], [5, 5.2, C.ochre], [3.4, 6.2, C.white]].forEach(([hx, hz, c], i) => b.house(hx, h(hx, hz) - 0.02, hz, c, i * 0.7, 1));

  // Sea ambulance jetty
  b.box(-1.8, 0.28, 7.4, 0.28, 0.05, 1.3, C.tar, 0.2);
  [[-2.7, 6.6], [-2.2, 7.5]].forEach(([rx, rz], i) => b.rorbu(rx, 0.44, rz, 0.3, i ? C.ochre : C.red));

  // Air ambulance: leaves the roof, circles the fjord and comes home
  const heli = helicopter(0xc5472e);
  world.add(heli.g);
  const pad = new T.Vector3(x - 0.4, y + 2.58, z);
  life.push((t) => {
    heli.rotor.rotation.y += 0.7;
    const c = (t * 0.07) % 1;
    const up = smooth(0, 0.08, c) * (1 - smooth(0.9, 1, c));
    const a = c * Math.PI * 2 - 1.2;
    const [ox, oz] = [Math.cos(a) * 7.5 - 0.5, Math.sin(a) * 5.5 + 3];
    heli.g.position.set(lerp(pad.x, ox, up), lerp(pad.y, 5.2 + Math.sin(a * 2) * 0.3, up), lerp(pad.z, oz, up));
    heli.g.rotation.y = -a - Math.PI / 2;
    heli.g.rotation.z = up * 0.1;
  });

  // Ambulances on the main road, and the sea ambulance out on the fjord
  plan.roads.slice(0, 2).forEach((road, i) => {
    const amb = car(0xf1ece0, 0xc5472e);
    world.add(amb);
    life.push((t) => {
      const p = along(road, t * (0.03 + i * 0.012) + i * 0.7);
      amb.position.set(p.x, h(p.x, p.z) + 0.01, p.z);
      amb.rotation.y = p.ry;
    });
  });
  const sea = ferry(0xc5472e);
  sea.scale.setScalar(0.7);
  world.add(sea);
  const seaRoute = (t: number): [number, number] => {
    const u = (Math.sin(t * 0.11) + 1) / 2;
    return [lerp(-1.2, -3.6, u), lerp(10.6, 5.6, u)];
  };
  life.push((t) => sail(sea, seaRoute, t));
}


// ---- Small shared pieces ----

const columns = (b: Batch, x: number, y: number, z: number, w: number, h: number, n: number, ry: number, hex: number) => {
  for (let i = 0; i < n; i++) {
    const k = (i / (n - 1) - 0.5) * w;
    b.cyl(x + Math.cos(ry) * k, y, z - Math.sin(ry) * k, 0.045, h, hex, 0.04, 8);
  }
};
const crowd = (b: Batch, x: number, y: number, z: number, n: number, spread: number, seed = 1) => {
  const tones = [0xa24b38, 0x3f5f5a, 0xcbb385, 0x4a4f63, 0xe6dfd0];
  for (let i = 0; i < n; i++) b.person(x + (hash(i, seed) - 0.5) * spread, y, z + (hash(seed, i) - 0.5) * spread, tones[i % 5]);
};
const town = (b: Batch, h: Ctx["h"], spots: number[][]) =>
  spots.forEach(([x, z], i) => b.house(x, h(x, z) - 0.02, z, [C.white, C.red, C.ochre, C.white, 0x5f7f78][i % 5], i * 0.9, 1));
const driver = ({ world, h, life }: Ctx, road: [number, number][], hex: number, speed: number, stripe?: number, offset = 0) => {
  const v = car(hex, stripe);
  world.add(v);
  life.push((t) => {
    const p = along(road, t * speed + offset);
    v.position.set(p.x, h(p.x, p.z) + 0.01, p.z);
    v.rotation.y = p.ry;
  });
};
// Keeps a boat on its course. The bow follows the direction of travel, and the turn
// at each end of the route happens slowly, the way a boat actually turns.
const sail = (boat: T.Object3D, route: (t: number) => [number, number], t: number) => {
  const [x, z] = route(t);
  const [nx, nz] = route(t + 0.6);
  boat.position.set(x, 0.03, z);
  const dx = nx - x;
  const dz = nz - z;
  if (Math.hypot(dx, dz) < 0.0015) return;
  let turn = -Math.atan2(dz, dx) - boat.rotation.y;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  boat.rotation.y += turn * 0.015;
};
const shuttle = ({ world, life }: Ctx, boat: T.Object3D, a: [number, number], b: [number, number], speed: number) => {
  world.add(boat);
  const route = (t: number): [number, number] => {
    const u = (Math.sin(t * speed) + 1) / 2;
    return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  };
  boat.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  life.push((t) => sail(boat, route, t));
};


// Local position in a building turned by ry, as a place in the world.
const spot3 = ([x, z]: [number, number], y: number): [number, number, number] => [x, y, z];
const inBuilding = (cx: number, cz: number, ry: number, lx: number, lz: number): [number, number] => [cx + Math.cos(ry) * lx + Math.sin(ry) * lz, cz - Math.sin(ry) * lx + Math.cos(ry) * lz];

// Laps on the inside lane of the track: two straights and two bends.
const LANE = 0.72;
const STRAIGHT = 1.2;
const LAP = 2 * STRAIGHT + 2 * Math.PI * LANE;
const laneAt = (d: number): [number, number] => {
  const s = ((d % LAP) + LAP) % LAP;
  if (s < STRAIGHT) return [-0.6 + s, LANE];
  if (s < STRAIGHT + Math.PI * LANE) {
    const a = (s - STRAIGHT) / LANE;
    return [0.6 + Math.sin(a) * LANE, Math.cos(a) * LANE];
  }
  if (s < 2 * STRAIGHT + Math.PI * LANE) return [0.6 - (s - STRAIGHT - Math.PI * LANE), -LANE];
  const a = (s - 2 * STRAIGHT - Math.PI * LANE) / LANE;
  return [-0.6 - Math.sin(a) * LANE, -Math.cos(a) * LANE];
};
const onTrack = (d: number) => inBuilding(-6.1, -2.8, 0.4, ...laneAt(d));

// The ward is a real room, built inside the plinth under the hospital. Nothing of it
// shows from outside, and the tour dissolves into it at the door.
const WARD = { x: 5, y: -2.62, z: -1.2, ry: -0.2 };
const HALL = { x: -2.7, y: 1, z: -4.1, ry: 0.1 };

// Drawn surfaces for the tour's close-ups: chalk on the board and a plan on the table.
const surface = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  draw(g);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
};
const HAND = "'Chalkboard SE', 'Segoe Print', 'Bradley Hand', 'Comic Sans MS', cursive";
function chalkboard() {
  return surface(1250, 500, (g) => {
    g.fillStyle = "#2c473d";
    g.fillRect(0, 0, 1250, 500);
    // Old wiping, left in faint arcs
    for (let i = 0; i < 26; i++) {
      g.strokeStyle = `rgba(230, 236, 228, ${0.012 + hash(i, 2) * 0.016})`;
      g.lineWidth = 30 + hash(i, 3) * 40;
      g.beginPath();
      g.arc(hash(i, 4) * 1250, hash(i, 5) * 500 + 200, 120 + hash(i, 6) * 220, Math.PI * 1.1, Math.PI * 1.9);
      g.stroke();
    }
    const chalk = (text: string, x: number, y: number, size: number, tint = "#f3f0e6") => {
      g.font = `${size}px ${HAND}`;
      g.fillStyle = tint;
      for (let k = 0; k < 3; k++) {
        g.globalAlpha = 0.42;
        g.fillText(text, x + (hash(k, x) - 0.5) * 1.6, y + (hash(k, y) - 0.5) * 1.6);
      }
      g.globalAlpha = 1;
    };
    const line = (pts: [number, number][], width = 4, tint = "rgba(243, 240, 230, 0.8)") => {
      g.strokeStyle = tint;
      g.lineWidth = width;
      g.lineCap = "round";
      g.beginPath();
      pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    };
    chalk("Funksjoner", 70, 95, 64);
    line([[70, 112], [400, 108]], 4);
    chalk("f(x) = x² − 2x − 3", 80, 200, 50);
    chalk("Nullpunkter:", 80, 285, 42);
    chalk("x = −1  og  x = 3", 120, 345, 42, "#f2d98c");
    chalk("Eksamen 12. desember", 80, 455, 32);
    // The graph, with its axes
    const ox = 900, oy = 300, s = 46;
    line([[700, oy], [1180, oy]], 3);
    line([[ox, 470], [ox, 60]], 3);
    line([[1180, oy], [1164, oy - 9]], 3);
    line([[1180, oy], [1164, oy + 9]], 3);
    const curve: [number, number][] = [];
    for (let x = -2.2; x <= 4.2; x += 0.1) curve.push([ox + x * s, oy - (x * x - 2 * x - 3) * s * 0.42]);
    line(curve.filter(([, y]) => y > 50 && y < 480), 5, "rgba(242, 217, 140, 0.9)");
    for (const x of [-1, 3]) {
      g.fillStyle = "#f3f0e6";
      g.beginPath();
      g.arc(ox + x * s, oy, 7, 0, Math.PI * 2);
      g.fill();
    }
    // Chalk is never solid
    const dust = g.getImageData(0, 0, 1250, 500);
    for (let i = 0; i < dust.data.length; i += 4) if (dust.data[i] > 120 && hash(i % 1250, (i / 5000) | 0) < 0.22) dust.data[i + 3] = 150;
    g.putImageData(dust, 0, 0);
  });
}
function blueprint() {
  return surface(600, 400, (g) => {
    g.fillStyle = "#2d5f8e";
    g.fillRect(0, 0, 600, 400);
    g.strokeStyle = "rgba(255, 255, 255, 0.09)";
    g.lineWidth = 1;
    for (let x = 0; x <= 600; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 400); g.stroke(); }
    for (let y = 0; y <= 400; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(600, y); g.stroke(); }
    g.strokeStyle = "#eef4fa";
    g.lineWidth = 7;
    g.strokeRect(60, 50, 380, 280);
    g.lineWidth = 4;
    const wall = (a: [number, number], b: [number, number]) => { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
    wall([250, 50], [250, 200]);
    wall([60, 200], [190, 200]);
    wall([250, 250], [440, 250]);
    wall([340, 250], [340, 330]);
    // Doors swing on thin arcs
    g.lineWidth = 2;
    for (const [x, y, r, a0] of [[190, 200, 50, 0], [250, 200, 45, Math.PI / 2], [340, 250, 42, 0]] as [number, number, number, number][]) {
      g.beginPath(); g.arc(x, y, r, a0, a0 + Math.PI / 2); g.stroke();
    }
    g.setLineDash([6, 6]);
    wall([60, 360], [440, 360]);
    wall([480, 50], [480, 330]);
    g.setLineDash([]);
    g.fillStyle = "#eef4fa";
    g.font = "16px Helvetica, Arial, sans-serif";
    g.fillText("12 400", 230, 380);
    g.fillText("Stue", 120, 130);
    g.fillText("Kjøkken", 300, 140);
    g.fillText("Bad", 375, 300);
    g.strokeRect(470, 340, 118, 48);
    g.font = "bold 14px Helvetica, Arial, sans-serif";
    g.fillText("PLAN 1. ETG", 478, 360);
    g.font = "12px Helvetica, Arial, sans-serif";
    g.fillText("Målestokk 1:100", 478, 378);
  });
}
const drawn = (tex: T.Texture, w: number, h: number) => {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
  m.receiveShadow = true;
  return m;
};

// The concert: a lighting rig, moving beams, a wall of lights and the sound system.
function stageShow({ b, world, life }: Ctx) {
  const RY = 0.3;
  const spot = (u: number, v: number): [number, number] => inBuilding(-4.5, 5.9, RY, u, v);
  // Truss with lamps, on two towers
  for (const u of [-0.6, 0.6]) {
    const [x, z] = spot(u, 0.02);
    b.box(x, 0.5, z, 0.05, 1.1, 0.05, 0x2a2c2e, RY);
  }
  const [tx, tz] = spot(0, 0.02);
  b.box(tx, 1.56, tz, 1.3, 0.05, 0.05, 0x2a2c2e, RY);
  // Speakers at each side, with a monitor at the singer's feet
  for (const u of [-0.72, 0.72]) {
    const [x, z] = spot(u, 0.3);
    b.box(x, 0.5, z, 0.16, 0.34, 0.14, 0x1c1c1e, RY);
    for (const y of [0.6, 0.74]) b.put(new T.CylinderGeometry(0.046, 0.046, 0.01, 14).rotateX(Math.PI / 2), 0x46484c, x + 0.02, y, z + 0.072, RY);
  }
  const [mx, mz] = spot(0.02, 0.2);
  b.cyl(mx, 0.58, mz, 0.006, 0.17, 0x2a2c2e, 0.004, 6);
  b.put(new T.SphereGeometry(0.012, 8, 6), 0x8a8f90, mx, 0.755, mz);
  b.box(...spot3(spot(-0.02, 0.24), 0.58), 0.12, 0.05, 0.08, 0x1c1c1e, RY);

  // Wall of warm lights behind the band, rolling in waves
  const bulb = new T.SphereGeometry(0.014, 8, 6);
  const rows = [0, 1, 2, 3, 4].map(() => new T.MeshBasicMaterial({ color: 0xffc27a }));
  for (let r = 0; r < 5; r++) {
    for (let i = 0; i < 15; i++) {
      const [x, z] = spot(-0.49 + i * 0.07, -0.245);
      const m = new T.Mesh(bulb, rows[(i + r) % 5]);
      m.position.set(x, 0.72 + r * 0.075, z);
      world.add(m);
    }
  }
  const warm = new T.Color();
  life.push((t) => rows.forEach((m, i) => m.color.copy(warm.setHSL(0.09 - Math.max(0, Math.sin(t * 1.8 + i * 1.2)) * 0.03, 0.9, 0.3 + Math.max(0, Math.sin(t * 1.8 + i * 1.2)) * 0.45))));

  // Beams of light from the truss, sweeping slowly over the stage
  [[-0.42, 0xffb45e, 0], [-0.14, 0xff6a8a, 1.6], [0.14, 0x7fd6c4, 3.1], [0.42, 0xffb45e, 4.4]].forEach(([u, hex, phase]) => {
    const [x, z] = spot(u, 0.03);
    const arm = new T.Group();
    arm.position.set(x, 1.53, z);
    const beam = new T.Mesh(
      new T.ConeGeometry(0.2, 1, 20, 1, true).translate(0, -0.5, 0),
      new T.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.11, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }),
    );
    const head = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 0.07, 10), new T.MeshBasicMaterial({ color: hex }));
    head.position.y = -0.02;
    arm.add(beam, head);
    world.add(arm);
    life.push((t) => {
      arm.rotation.z = Math.sin(t * 0.7 + phase) * 0.34;
      arm.rotation.x = -0.3 + Math.cos(t * 0.5 + phase) * 0.2;
    });
  });
}

// The people, the rooms and the small things you only see on the flight.
function norgeDetail(c: Ctx) {
  const { b, h, world, life, plan } = c;

  // Lamps and benches along the roads
  for (const road of plan.roads) {
    for (let i = 0; i < road.length - 1; i++) {
      const [[ax, az], [bx, bz]] = [road[i], road[i + 1]];
      const n = Math.floor(Math.hypot(bx - ax, bz - az) / 1.1);
      for (let k = 1; k <= n; k++) {
        const [x, z] = [lerp(ax, bx, k / (n + 1)) + 0.24, lerp(az, bz, k / (n + 1)) + 0.24];
        if (Math.hypot(x, z) < 11.8 && h(x, z) > 0.4) b.lamp(x, h(x, z) - 0.01, z);
      }
    }
  }

  // Hospital: a ward in the low wing, ambulances and cars at the door
  const ward = (lx: number, lz: number) => inBuilding(WARD.x, WARD.z, WARD.ry, lx, lz);
  const inRoom = (x: number, y: number, z: number, w: number, tall: number, d: number, hex: number) => {
    const [px, pz] = ward(x, z);
    b.box(px, WARD.y + y, pz, w, tall, d, hex, WARD.ry);
  };
  const glowing = (x: number, y: number, z: number, w: number, tall: number, d: number, hex: number) => {
    const [px, pz] = ward(x, z);
    const m = new T.Mesh(new T.BoxGeometry(w, tall, d), new T.MeshBasicMaterial({ color: hex }));
    m.position.set(px, WARD.y + y + tall / 2, pz);
    m.rotation.y = WARD.ry;
    c.world.add(m);
  };
  b.room(WARD.x, WARD.y, WARD.z, 2.2, 0.72, 1.7, 0xd9d6cc, 0xb4bfb8, WARD.ry);
  // Floor bands, skirting and a ceiling with light panels
  for (let i = 0; i < 4; i++) inRoom(-0.8 + i * 0.54, 0.012, 0, 0.012, 0.002, 1.68, 0xc2cdc6);
  inRoom(0, 0.012, -0.84, 2.18, 0.05, 0.01, 0x9fb3ab);
  { const [cx, cz] = ward(0, 0); const roof = new T.Mesh(new T.BoxGeometry(2.2, 0.01, 1.7), new T.MeshBasicMaterial({ color: 0xcfcdc4 })); roof.position.set(cx, WARD.y + 0.712, cz); roof.rotation.y = WARD.ry; c.world.add(roof); }
  [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.4], [0.5, 0.4]].forEach(([x, z]) => {
    const [px, pz] = ward(x, z);
    const panel = new T.Mesh(new T.BoxGeometry(0.42, 0.006, 0.24), new T.MeshBasicMaterial({ color: 0xfff6e6 }));
    panel.position.set(px, WARD.y + 0.704, pz);
    panel.rotation.y = WARD.ry;
    c.world.add(panel);
  });
  // A wall of windows with the fjord light coming in
  [-0.68, 0, 0.68].forEach((x) => {
    inRoom(x, 0.16, -0.842, 0.6, 0.46, 0.012, 0xdfe5e0);
    glowing(x, 0.18, -0.834, 0.54, 0.42, 0.006, 0xd5eaf2);
    glowing(x, 0.18, -0.83, 0.54, 0.12, 0.002, 0x9fc6cf);
    inRoom(x, 0.18, -0.828, 0.012, 0.42, 0.006, 0xf4f2eb);
    inRoom(x, 0.38, -0.828, 0.54, 0.012, 0.006, 0xf4f2eb);
  });
  // Cabinets, a sink and supplies along the wall
  for (let i = 0; i < 5; i++) {
    inRoom(-1.03, 0.012, -0.58 + i * 0.24, 0.12, 0.17, 0.22, 0xfbfaf5);
    inRoom(-0.965, 0.1, -0.58 + i * 0.24, 0.006, 0.012, 0.08, 0x9aa0a0);
    inRoom(-1.05, 0.4, -0.58 + i * 0.24, 0.09, 0.16, 0.22, 0xfbfaf5);
  }
  inRoom(-1.03, 0.182, -0.1, 0.13, 0.012, 1.2, 0x8ea3a0);
  inRoom(-1.03, 0.194, -0.34, 0.06, 0.05, 0.03, 0xc4c8c8);
  [[-0.5, 0x7fa7c4], [-0.44, 0xd9a441], [-0.38, 0xe9e7df], [0.1, 0x8fb7c4], [0.17, 0xc5472e]].forEach(([z, hex]) => inRoom(-1.03, 0.194, z, 0.04, 0.05, 0.04, hex));
  // The bed in the middle of the room, with the patient under the blanket
  const [BX, BZ] = [0, -0.22];
  inRoom(BX, 0.012, BZ, 0.46, 0.05, 0.24, 0x9aa5a3);
  inRoom(BX, 0.062, BZ, 0.46, 0.06, 0.24, 0xc9d1cf);
  inRoom(BX, 0.122, BZ, 0.46, 0.03, 0.235, 0xfbfaf6);
  inRoom(BX - 0.235, 0.05, BZ, 0.012, 0.16, 0.25, 0x8b9694);
  inRoom(BX + 0.235, 0.05, BZ, 0.012, 0.11, 0.25, 0x8b9694);
  inRoom(BX + 0.06, 0.152, BZ, 0.32, 0.012, 0.24, 0x8fb7c4);
  inRoom(BX - 0.1, 0.152, BZ, 0.05, 0.016, 0.24, 0xf1efe8);
  inRoom(BX - 0.18, 0.152, BZ, 0.1, 0.022, 0.16, 0xffffff);
  {
    const [cx, cz] = ward(BX + 0.06, BZ);
    b.put(new T.SphereGeometry(0.1, 14, 10).scale(1.45, 0.42, 0.72), 0x8fb7c4, cx, WARD.y + 0.172, cz, WARD.ry);
    const [hx, hz] = ward(BX - 0.17, BZ);
    b.put(new T.SphereGeometry(0.031, 14, 10), 0xd9b394, hx, WARD.y + 0.2, hz);
    const [ax, az] = ward(BX - 0.205, BZ);
    b.put(new T.SphereGeometry(0.034, 14, 10), 0x7a7067, ax, WARD.y + 0.197, az);
  }
  // Monitor with a heartbeat running across it, and a drip stand
  inRoom(-0.4, 0.012, -0.44, 0.05, 0.38, 0.05, 0x8b9694);
  inRoom(-0.4, 0.39, -0.44, 0.2, 0.15, 0.03, 0x1e2422);
  glowing(-0.4, 0.405, -0.423, 0.17, 0.115, 0.003, 0x0c2a24);
  {
    const [mx, mz] = ward(-0.4, -0.418);
    const dot = new T.Mesh(new T.BoxGeometry(0.01, 0.008, 0.002), new T.MeshBasicMaterial({ color: 0x7fffc0 }));
    c.world.add(dot);
    life.push((t) => {
      const k = (t * 0.7) % 1;
      const pulse = k > 0.42 && k < 0.5 ? Math.sin(((k - 0.42) / 0.08) * Math.PI * 2) : 0;
      const dx = (k - 0.5) * 0.16;
      dot.position.set(mx + Math.cos(WARD.ry) * dx, WARD.y + 0.462 + pulse * 0.035, mz - Math.sin(WARD.ry) * dx);
      dot.rotation.y = WARD.ry;
    });
  }
  {
    const [sx, sz] = ward(-0.3, -0.42);
    b.cyl(sx, WARD.y + 0.012, sz, 0.006, 0.46, 0xc4c8c8, 0.006, 6);
    b.cyl(sx, WARD.y + 0.012, sz, 0.05, 0.012, 0xa8b0ae, 0.05, 10);
    b.box(sx, WARD.y + 0.42, sz, 0.05, 0.08, 0.02, 0xe8f0f0, WARD.ry);
  }
  // A lamp over the bed, a curtain on its rail, chairs, a plant and a clock
  {
    const [lx, lz] = ward(BX, BZ);
    b.cyl(lx, WARD.y + 0.6, lz, 0.008, 0.12, 0xa8b0ae, 0.008, 6);
    b.cyl(lx, WARD.y + 0.56, lz, 0.1, 0.05, 0xdfe3e1, 0.05, 16);
    b.put(new T.CylinderGeometry(0.09, 0.09, 0.004, 16), 0xfff6e4, lx, WARD.y + 0.558, lz, 0, b.lit);
  }
  inRoom(0, 0.62, 0.02, 1, 0.008, 0.008, 0xa8b0ae);
  for (let i = 0; i < 7; i++) inRoom(-0.72 + i * 0.03, 0.08, -0.3 + i * 0.05, 0.018, 0.54, 0.05, i % 2 ? 0xbfd6d4 : 0xaecbca);
  inRoom(0.78, 0.09, -0.08, 0.13, 0.015, 0.13, 0x7b5238);
  inRoom(0.78, 0.012, -0.08, 0.03, 0.08, 0.03, 0x4a4f54);
  inRoom(0.84, 0.1, -0.08, 0.015, 0.12, 0.13, 0x7b5238);
  inRoom(0.92, 0.012, -0.72, 0.1, 0.1, 0.1, 0xb5523a);
  {
    const [px, pz] = ward(0.92, -0.72);
    b.put(new T.IcosahedronGeometry(0.11, 1).scale(0.9, 1.4, 0.9), 0x5f8f62, px, WARD.y + 0.24, pz);
    const [wx, wz] = ward(1.09, 0.1);
    b.put(new T.CylinderGeometry(0.05, 0.05, 0.01, 18).rotateZ(Math.PI / 2), 0xffffff, wx, WARD.y + 0.5, wz, WARD.ry);
  }
  // The door people come in through, on the end of the wing above
  b.box(5.92, 1, -0.93, 0.02, 0.36, 0.26, C.dark, -0.2);
  b.parked(6.5, 1, 0.3, 0xf0ece2, 0.1);
  b.parked(6.5, 1, 0.55, 0x47606a, 0.1);
  b.parked(6.5, 1, 0.8, 0x9c3a2b, 0.1);

  // University: a lecture hall, bikes outside and a teacher at the board
  const hall = (lx: number, lz: number) => inBuilding(HALL.x, HALL.z, HALL.ry, lx, lz);
  b.room(HALL.x, HALL.y, HALL.z, 1.4, 0.74, 0.64, 0xe6dcc8, 0x9c6b47, HALL.ry);
  const [bx, bz] = hall(0, -0.305);
  b.box(bx, HALL.y + 0.15, bz, 0.96, 0.4, 0.012, 0x6b4a32, HALL.ry);
  b.box(bx, HALL.y + 0.17, bz, 0.9, 0.36, 0.014, 0x2c473d, HALL.ry);
  b.box(bx, HALL.y + 0.16, bz + Math.cos(HALL.ry) * 0.012, 0.9, 0.008, 0.018, 0x6b4a32, HALL.ry);
  {
    const board = drawn(chalkboard(), 0.9, 0.36);
    const [fx, fz] = hall(0, -0.2972);
    board.position.set(fx, HALL.y + 0.35, fz);
    board.rotation.y = HALL.ry;
    world.add(board);
  }
  // Raked rows: a bench to sit on and a desk in front, the students at them come with the tour
  const RAKE = [[-0.04, 0.06], [0.1, 0.1], [0.23, 0.14]];
  RAKE.forEach(([lz, rise], r) => {
    const [sx, sz] = hall(0, lz - 0.005);
    b.box(sx, HALL.y, sz, 1.2, rise, 0.14, 0x7b5238, HALL.ry);
    const [sbx, sbz] = hall(0, lz + 0.03);
    b.box(sbx, HALL.y + rise, sbz, 1.1, 0.07, 0.04, 0x4f3a2a, HALL.ry);
    const below = r ? RAKE[r - 1][1] : 0;
    const [dx, dz] = hall(0, lz - 0.052);
    b.box(dx, HALL.y + rise + 0.118, dz, 1.12, 0.01, 0.05, 0xb88a5c, HALL.ry);
    const [px, pz] = hall(0, lz - 0.076);
    b.box(px, HALL.y + below, pz, 1.12, rise + 0.118 - below, 0.008, 0x6b4a32, HALL.ry);
    // Things on the desks
    for (let i = 0; i < 4; i++) {
      if (hash(i, r + 11) < 0.35) continue;
      const [nx, nz] = hall(-0.42 + i * 0.28 + 0.03, lz - 0.055);
      b.box(nx, HALL.y + rise + 0.128, nz, 0.045, 0.003, 0.032, i % 2 ? 0xf3efe6 : 0x3d4650, HALL.ry + 0.2);
    }
  });
  // Students, in the world's own faceted style: leaning over the desk, each with their own hair.
  const STUDENT_LOOKS: [number, number, number, "short" | "long" | "bun" | "tail"][] = [
    [0x3f5f5a, 0xd9b394, 0x3a2a20, "long"], [0xc98a3a, 0x9c7560, 0x1f1a17, "short"], [0x7a5a6e, 0xe6cfc0, 0x8a6a40, "tail"],
    [0x2f4f6a, 0xe6cfc0, 0x2a2018, "short"], [0xb24a4a, 0xd9b394, 0xc9a46a, "bun"], [0xe6dfd0, 0x9c7560, 0x1f1a17, "long"],
    [0x4f6a3f, 0xd9b394, 0x5a3a24, "short"], [0x6a7a8a, 0xe6cfc0, 0x2a2018, "tail"],
  ];
  const student = (lx: number, lz: number, rise: number, k: number) => {
    const [shirt, skin, hairHex, hair] = STUDENT_LOOKS[k % STUDENT_LOOKS.length];
    const y = HALL.y + rise + 0.07;
    const turn = HALL.ry + (hash(lx, lz) - 0.5) * 0.3;
    // Local: x across, z towards the board is negative. Each part is placed, then the whole is turned.
    const at = (fx: number, fy: number, fz: number): [number, number, number] => {
      const [x, z] = hall(lx + Math.cos(turn - HALL.ry) * fx + Math.sin(turn - HALL.ry) * fz, lz - Math.sin(turn - HALL.ry) * fx + Math.cos(turn - HALL.ry) * fz);
      return [x, y + fy, z];
    };
    const lean = 0.32;
    b.put(new T.CylinderGeometry(0.026, 0.03, 0.085, 7).rotateX(-lean), shirt, ...at(0, 0.045, -0.006), turn);
    b.put(new T.SphereGeometry(0.03, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.05, 0.5, 0.85).rotateX(-lean), shirt, ...at(0, 0.086, -0.02), turn);
    for (const side of [-1, 1]) {
      b.put(new T.CylinderGeometry(0.0085, 0.008, 0.06, 6).rotateX(Math.PI / 2 - 0.5), shirt, ...at(side * 0.031, 0.07, -0.045), turn);
      b.put(new T.IcosahedronGeometry(0.008, 0), skin, ...at(side * 0.022, 0.05, -0.075));
    }
    b.put(new T.CylinderGeometry(0.008, 0.009, 0.014, 6), skin, ...at(0, 0.094, -0.03), turn);
    const head: [number, number, number] = [0, 0.118, -0.042];
    b.put(new T.IcosahedronGeometry(0.02, 1).scale(0.92, 1.05, 0.98), skin, ...at(...head));
    b.put(new T.IcosahedronGeometry(0.0215, 1).scale(0.95, 0.9, 1.02), hairHex, ...at(head[0], head[1] + 0.006, head[2] + 0.004));
    if (hair === "long") b.put(new T.BoxGeometry(0.036, 0.045, 0.014).rotateX(-0.15), hairHex, ...at(0, 0.096, -0.025), turn);
    if (hair === "bun") b.put(new T.IcosahedronGeometry(0.01, 0), hairHex, ...at(0, head[1] + 0.024, head[2] + 0.012));
    if (hair === "tail") b.put(new T.ConeGeometry(0.008, 0.04, 5).rotateX(Math.PI - 0.3), hairHex, ...at(0, 0.1, -0.02), turn);
    // A laptop or a notebook in front of them
    b.box(...at(0, 0.048, -0.082), 0.05, 0.003, 0.034, k % 3 ? 0xf3efe6 : 0x3d4650, turn);
    if (k % 3 === 0) b.put(new T.BoxGeometry(0.05, 0.032, 0.003).rotateX(-0.25), 0x3d4650, ...at(0, 0.064, -0.1), turn);
  };
  RAKE.forEach(([lz, rise], r) => {
    // The back row, closest to the camera, stays empty, and so does the front row in the lecturer's line.
    if (r === 2) return;
    [-0.42, -0.14, 0.14, 0.42].forEach((lx, i) => {
      if ((r === 0 && lx > 0) || hash(i, r + 21) < 0.12) return;
      student(lx + (hash(i, r) - 0.5) * 0.04, lz + 0.032, rise, r * 4 + i);
    });
  });

  // Teacher's desk and a lamp
  {
    const [tx, tz] = hall(-0.42, -0.2);
    b.box(tx, HALL.y, tz, 0.2, 0.12, 0.08, 0x6b4a32, HALL.ry);
    b.box(tx, HALL.y + 0.12, tz, 0.22, 0.008, 0.09, 0xb88a5c, HALL.ry);
    b.box(tx + 0.04, HALL.y + 0.128, tz, 0.07, 0.004, 0.05, 0x2f3438, HALL.ry);
    b.cyl(tx - 0.06, HALL.y + 0.128, tz, 0.012, 0.03, 0x8a5b3e, 0.012, 10);
  }
  b.bikes(-1.9, 1, -2.2, 7, [0xa24b38, 0x2f4f6a, 0x3f5f5a, 0xe6dfd0]);
  b.bench(-0.2, 1, -3.2, 0.2);
  b.bench(0.4, 1, -3.1, -0.1);
  b.box(...((([x, z]) => [x, 1, z])(hall(0, 0.335))) as [number, number, number], 0.18, 0.36, 0.015, C.tar, HALL.ry);

  // Sea: a small boat at the pens, and the captain on the quay
  // A small open boat: a hull that narrows to a bow, a seat, and floats round the pen
  const hullGeo = new T.BoxGeometry(0.62, 0.1, 0.26, 8, 1, 2);
  {
    const v = hullGeo.attributes.position;
    for (let k = 0; k < v.count; k++) {
      const x = v.getX(k);
      const bow = Math.max(0, (x - 0.08) / 0.23);
      v.setZ(k, v.getZ(k) * (1 - bow * bow * 0.92) * (v.getY(k) < 0 ? 0.78 : 1));
      if (v.getY(k) > 0) v.setY(k, v.getY(k) + bow * 0.03);
    }
    hullGeo.computeVertexNormals();
  }
  const skiff = part(hullGeo, 0xe6e0d2);
  const rim = part(new T.BoxGeometry(0.5, 0.012, 0.02), 0x2f4f6a);
  rim.position.set(-0.04, 0.05, 0.118);
  const rim2 = rim.clone();
  rim2.position.z = -0.118;
  const thwart = part(new T.BoxGeometry(0.05, 0.01, 0.22), C.wood);
  thwart.position.set(-0.12, 0.03, 0);
  // The sample kit: a bucket of sea water, bottles and a hand net
  const bucket = part(new T.CylinderGeometry(0.026, 0.022, 0.045, 12), 0xf3efe6);
  bucket.position.set(0.06, 0.07, -0.05);
  const water = part(new T.CylinderGeometry(0.024, 0.024, 0.002, 12), 0x3f7f8a);
  water.position.set(0.06, 0.088, -0.05);
  const bottle = part(new T.CylinderGeometry(0.008, 0.008, 0.03, 8), 0xbfe3e6);
  bottle.position.set(0.1, 0.065, 0.04);
  const bottle2 = bottle.clone();
  bottle2.position.set(0.115, 0.065, 0.06);
  const pole = part(new T.CylinderGeometry(0.004, 0.004, 0.5, 6).rotateZ(1.25), C.wood);
  pole.position.set(-0.05, 0.12, -0.09);
  const hoop = part(new T.TorusGeometry(0.04, 0.004, 6, 16), 0x3a3430);
  hoop.position.set(-0.28, 0.06, -0.09);
  hoop.rotation.y = Math.PI / 2;
  skiff.add(rim, rim2, thwart, bucket, water, bottle, bottle2, pole, hoop);
  skiff.position.set(1.1, 0.06, 7.7);
  skiff.rotation.y = 0.3;
  world.add(skiff);
  for (let i = 0; i < 6; i++) b.put(new T.SphereGeometry(0.03, 8, 6), i % 2 ? 0xc5472e : 0xe7c24a, -0.2 + i * 0.1, 0.05, 7.1 + (i % 2) * 0.1);
  // The research ship, moored in the fjord: captain at the wheel, a deckhand on the lines
  b.box(0, 0, 4.1, 0.42, 0.24, 1.6, 0x2c4650);
  b.box(0, 0.24, 4.1, 0.44, 0.02, 1.62, 0xc9c0ad);
  b.put(new T.ConeGeometry(0.21, 0.4, 4).rotateY(Math.PI / 4).rotateX(-Math.PI / 2).scale(1, 0.34, 1), 0x2c4650, 0, 0.12, 3.1);
  b.block(0, 0.26, 4.5, 0.32, 0.34, 0.5, 0xeee9dd, 0, 1, 3);
  b.block(0, 0.6, 4.56, 0.24, 0.16, 0.26, 0xeee9dd, 0, 1, 2);
  b.cyl(0, 0.76, 4.56, 0.012, 0.42, C.tar, 0.008, 6);
  b.cyl(0.1, 0.26, 3.5, 0.02, 0.08, C.tar, 0.02, 6);
  b.box(0, 0.262, 4.15, 0.12, 0.08, 0.12, C.tar);
  b.cyl(0, 0.262, 3.97, 0.012, 0.19, C.tar, 0.012, 6);
  b.put(new T.TorusGeometry(0.052, 0.007, 6, 20), C.wood, 0, 0.46, 3.98);
  for (let i = 0; i < 5; i++) b.cyl(2.92 + (i % 2) * 0.2, 0.35, 4.1 + i * 0.26, 0.022, 0.1, C.tar, 0.022, 6);
  // Railings along the deck, a life ring, coiled rope and a radar on the mast
  for (const side of [-1, 1]) {
    for (let k = 0; k <= 12; k++) b.cyl(side * 0.205, 0.26, 3.32 + k * 0.12, 0.004, 0.07, 0xd9d4c8, 0.004, 5);
    b.put(new T.CylinderGeometry(0.005, 0.005, 1.44, 6).rotateX(Math.PI / 2), 0xd9d4c8, side * 0.205, 0.33, 4.04);
  }
  b.put(new T.TorusGeometry(0.04, 0.011, 8, 18).rotateY(Math.PI / 2), 0xe65a2c, 0.163, 0.46, 4.4);
  for (let q = 0; q < 4; q++) b.put(new T.TorusGeometry(0.04, 0.0115, 8, 4, Math.PI / 8).rotateZ((q * Math.PI) / 2 + Math.PI / 4 - Math.PI / 16).rotateY(Math.PI / 2), 0xf3efe6, 0.164, 0.46, 4.4);
  b.put(new T.TorusGeometry(0.028, 0.008, 6, 16).rotateX(Math.PI / 2), 0xcbb385, -0.1, 0.268, 3.62);
  b.put(new T.TorusGeometry(0.02, 0.007, 6, 14).rotateX(Math.PI / 2), 0xcbb385, -0.1, 0.276, 3.62);
  b.box(0, 1.1, 4.56, 0.12, 0.012, 0.02, 0x2f3438);
  b.put(new T.SphereGeometry(0.012, 8, 6), 0xffe6a8, 0, 1.19, 4.56, 0, b.lit);
  [[2.6, 7.6], [2.4, 7.2]].forEach(([x, z], i) => {
    b.box(x, 0.03, z, 0.42, 0.08, 0.16, i ? 0x2f5f70 : 0xeee9dd, 0.3);
    b.cyl(x + 0.04, 0.1, z, 0.008, 0.3, C.tar, 0.006, 5);
  });

  // Building site: drawings on a table, a worker and scaffolding
  b.box(7, 1.07, 3, 0.4, 0.016, 0.26, C.wood, 0);
  for (const [lx, lz] of [[-0.17, -0.1], [0.17, -0.1], [-0.17, 0.1], [0.17, 0.1]]) b.box(7 + lx, 0.95, 3 + lz, 0.012, 0.12, 0.012, C.tar);
  {
    const plan = drawn(blueprint(), 0.3, 0.2);
    plan.rotation.set(-Math.PI / 2, 0, 0.1);
    plan.position.set(6.99, 1.0885, 3);
    world.add(plan);
  }
  // A model of the house, a rolled drawing and a cup of coffee
  b.box(7.14, 1.086, 2.92, 0.06, 0.04, 0.05, 0xf3efe6, 0.4);
  b.roof(7.14, 1.126, 2.92, 0.065, 0.055, 0.03, 0xd9d4c8, 0.4);
  b.box(7.12, 1.086, 3.07, 0.035, 0.022, 0.03, 0xe6dfd0, 0.4);
  b.put(new T.CylinderGeometry(0.009, 0.009, 0.2, 10).rotateZ(Math.PI / 2), 0xe8e2d4, 6.98, 1.095, 2.885, 0.25);
  b.cyl(6.84, 1.086, 3.08, 0.012, 0.024, 0xf3efe6, 0.013, 12);
  b.cyl(6.84, 1.108, 3.08, 0.0105, 0.002, 0x4a2f20, 0.0105, 12);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) b.box(7.85 + i * 0.26, 0.95 + k * 0.4, 1.86, 0.014, 0.4, 0.014, 0x9aa0a0, 0.2);
  for (let k = 1; k < 3; k++) b.box(8.25, 0.95 + k * 0.4, 1.86, 0.84, 0.02, 0.09, C.wood, 0.2);
  for (let i = 0; i < 5; i++) b.cyl(9 + i * 0.15, 0.95, 3.3 - i * 0.04, 0.03, 0.34 - i * 0.03, 0xa49a88, 0.03, 7);

  // Track: a coach and two runners going round
  for (let i = 0; i < 4; i++) b.bench(-7.5 + i * 0.3, 1.1, -1.6, 0.4);

  // Wind: an engineer at the foot of the tower
  const [ex, ez] = [-10.08, -2.08];
  {
    // The service door in the tower stands open, with steps up to it, a lit control
    // cabinet beside the path, and the engineer's tools on the ground.
    const [tx, tz] = [-10.2, -2.4];
    const [dx, dz] = [0.35, 0.94];
    const face = Math.atan2(dx, dz);
    const ty = h(tx, tz) - 0.05;
    b.box(tx + dx * 0.046, ty + 0.03, tz + dz * 0.046, 0.05, 0.13, 0.012, 0x2f3438, face);
    b.box(tx + dx * 0.05 + 0.03, ty + 0.03, tz + dz * 0.05 - 0.012, 0.045, 0.125, 0.006, 0x9aa0a0, face + 1.2);
    b.box(tx + dx * 0.075, ty, tz + dz * 0.075, 0.08, 0.035, 0.05, 0x8a8f90, face);
    b.put(new T.PlaneGeometry(0.036, 0.1), 0xffd9a0, tx + dx * 0.0535, ty + 0.095, tz + dz * 0.0535, face, b.lit);
    const [cx, cz] = [ex + 0.32, ez + 0.06];
    const cy = h(cx, cz);
    b.box(cx, cy, cz, 0.12, 0.17, 0.07, 0x7b8a86, 0.5);
    b.box(cx + Math.sin(0.5) * 0.036, cy + 0.11, cz + Math.cos(0.5) * 0.036, 0.07, 0.035, 0.002, 0x9fd8c8, 0.5);
    b.put(new T.BoxGeometry(0.07, 0.035, 0.002), 0x9fd8c8, cx + Math.sin(0.5) * 0.037, cy + 0.128, cz + Math.cos(0.5) * 0.037, 0.5, b.lit);
    const [kx, kz] = [ex + 0.1, ez + 0.08];
    const ky = h(kx, kz);
    b.box(kx, ky, kz, 0.07, 0.032, 0.035, 0xc5472e, 0.3);
    b.box(kx, ky + 0.032, kz, 0.03, 0.012, 0.006, 0x2f3438, 0.3);
    b.put(new T.TorusGeometry(0.024, 0.01, 6, 14), 0x2f3438, ex - 0.09, ky + 0.026, ez + 0.1, 0.9);
    b.put(new T.TorusGeometry(0.024, 0.006, 6, 14), 0xd9a441, ex - 0.09, ky + 0.026, ez + 0.1, 0.9);
  }

  // Farm: tractor, hay, fences and the farmer
  {
    // Sheep: wool in tufts, a dark face with ears, thin legs. One is petted, two graze.
    const sheep = (sx: number, sz: number, ry: number, graze: boolean, s = 1) => {
      const sy = h(sx, sz) - 0.01;
      const at = (fx: number, fy: number, fz: number): [number, number, number] => [sx + (Math.cos(ry) * fx + Math.sin(ry) * fz) * s, sy + fy * s, sz + (-Math.sin(ry) * fx + Math.cos(ry) * fz) * s];
      for (const [fx, fy, fz, r] of [[0, 0.15, 0, 0.085], [0.06, 0.16, 0.035, 0.06], [0.06, 0.16, -0.035, 0.06], [-0.065, 0.155, 0.03, 0.062], [-0.065, 0.155, -0.03, 0.062], [0.01, 0.2, 0, 0.065], [-0.03, 0.12, 0, 0.07], [0.09, 0.14, 0, 0.055]])
        b.put(new T.IcosahedronGeometry(r * s, 1), 0xefe9dc, ...at(fx, fy, fz));
      const [hx, hy] = graze ? [0.15, 0.07] : [0.15, 0.2];
      b.put(new T.SphereGeometry(0.036 * s, 10, 8).scale(1.35, 0.95, 0.85), 0x2f2a27, ...at(hx, hy, 0), ry);
      b.put(new T.IcosahedronGeometry(0.03 * s, 0), 0xefe9dc, ...at(hx - 0.03, hy + 0.025, 0));
      for (const side of [-1, 1]) b.put(new T.SphereGeometry(0.012 * s, 6, 4).scale(1.8, 0.5, 0.9), 0x2f2a27, ...at(hx - 0.02, hy + 0.012, side * 0.03), ry + side * 0.5);
      for (const [dx, dz] of [[-0.06, -0.035], [-0.06, 0.035], [0.06, -0.035], [0.06, 0.035]]) {
        const [lx, , lz] = at(dx, 0, dz);
        b.cyl(lx, sy, lz, 0.009 * s, 0.1 * s, 0x2f2a27, 0.008 * s, 6);
      }
    };
    sheep(-5.72, 4.92, 0, false);
    sheep(-5.42, 5.24, 2.3, true, 0.92);
    sheep(-6.02, 5.42, -0.6, true, 0.85);
  }
  const tractor = new T.Group();
  const paint = (g: T.BufferGeometry, hex: number, x: number, y: number, z: number) => {
    const m = part(g, hex);
    m.position.set(x, y, z);
    tractor.add(m);
  };
  paint(new T.BoxGeometry(0.44, 0.15, 0.2), C.red, 0.1, 0.17, 0);
  paint(new T.BoxGeometry(0.16, 0.05, 0.2), C.dark, -0.14, 0.12, 0);
  paint(new T.BoxGeometry(0.08, 0.1, 0.1), 0x2a2a2a, -0.13, 0.28, 0);
  paint(new T.CylinderGeometry(0.03, 0.03, 0.008, 12), 0x23211f, 0.02, 0.33, 0);
  for (const [x, z, s] of [[-0.14, 0.13, 0.11], [-0.14, -0.13, 0.11], [0.24, 0.12, 0.065], [0.24, -0.12, 0.065]]) {
    const w = part(new T.CylinderGeometry(s, s, 0.055, 16), 0x23211f);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, s, z);
    tractor.add(w);
  }
  tractor.name = "traktor";
  world.add(tractor);
  const FIELD = 0.3;
  const fieldAt = (t: number): [number, number] => {
    const u = Math.sin(t * 0.16) * 1.2;
    return [-6.15 + Math.cos(FIELD) * u, 4 - Math.sin(FIELD) * u];
  };
  life.push((t) => {
    const [x, z] = fieldAt(t);
    tractor.position.set(x, h(x, z) - 0.01, z);
    tractor.rotation.y = FIELD + (Math.cos(t * 0.16) > 0 ? 0 : Math.PI);
  });
  for (const [hx, hz] of [[-7.5, 4.9], [-7.2, 5.25], [-6.85, 5.3], [-7.5, 5.3]]) b.put(new T.CylinderGeometry(0.1, 0.1, 0.14, 12).rotateZ(Math.PI / 2), 0xd8c98a, hx, h(hx, hz) + 0.09, hz, hx);
  b.fence(-7.9, 2, -7.9, 5.3, h);
  b.fence(-7.9, 5.3, -5.5, 5.3, h);

  // A small stage by the water, with a musician and an audience
  b.box(-4.5, 0.5, 5.9, 1, 0.08, 0.6, C.tar, 0.3);
  b.box(-4.6, 0.5, 5.64, 1.04, 0.6, 0.03, C.dark, 0.3);
  crowd(b, -4.75, 0.5, 6.85, 22, 1.25, 11);
  stageShow(c);
}

// ---- One world per subject group ----

// Teachers: a school in autumn, a kindergarten and a school bus.
function laerer(c: Ctx) {
  const { b } = c;
  const [x, y, z] = [0.6, 1, -2.6];
  b.block(x, y, z - 0.8, 3.2, 0.9, 0.8, C.brick, 0, 3, 16);
  b.block(x - 1.3, y, z + 0.4, 0.8, 0.7, 1.7, C.brick, 0, 2, 3);
  b.block(x + 1.3, y, z + 0.4, 0.8, 0.7, 1.7, C.brick, 0, 2, 3);
  b.roof(x, y + 0.9, z - 0.8, 0.86, 3.3, 0.22, C.roof, Math.PI / 2);
  b.box(x, y, z + 2.7, 3.4, 0.02, 1.5, C.pitch);
  b.box(x, y + 0.02, z + 2.7, 0.03, 0.01, 1.5, 0xeae5da);
  crowd(b, x, y, z + 0.8, 26, 1.8, 2);
  const [kx, ky, kz] = [-6, 0.95, 1.6];
  b.block(kx, ky, kz, 1.7, 0.4, 0.7, C.ochre, 0.3, 1, 8);
  b.roof(kx, ky + 0.4, kz, 0.76, 1.78, 0.22, C.sod, 0.3 + Math.PI / 2);
  b.box(kx + 0.5, ky, kz + 1.2, 0.5, 0.02, 0.5, C.sand);
  b.box(kx - 0.5, ky + 0.26, kz + 1.2, 0.5, 0.025, 0.025, C.tar);
  for (const d of [-0.74, -0.26]) b.box(kx + d, ky, kz + 1.2, 0.025, 0.28, 0.025, C.tar);
  crowd(b, kx, ky, kz + 1.2, 9, 1.3, 4);
  town(b, c.h, [[6.6, 1.6], [7.4, 0.6], [8.4, 1.8], [6.4, 3], [7.8, 3.2], [-7.6, -2.4], [-6.6, -3.4]]);
  driver(c, c.plan.roads[0], 0xd3a32f, 0.024);
}

// Technology: a dam across the valley, a plant, a bridge and a crane.
function teknologi(c: Ctx) {
  const { b, world, h, life } = c;
  const [dx, dz] = [-3.2, -6.4];
  b.box(dx, 1, dz, 4.6, 1.5, 0.5, C.concrete, 0.1);
  b.box(dx, 2.5, dz, 4.8, 0.06, 0.64, 0xb5b0a4, 0.1);
  b.block(dx + 0.3, 1, dz + 1, 1.5, 0.6, 0.7, C.concrete, 0.1, 2, 7);
  const [fx, fy, fz] = [4.8, 1, -1.6];
  b.block(fx, fy, fz, 2.4, 0.9, 1.1, C.steel, -0.2, 2, 10);
  b.block(fx + 0.4, fy, fz + 1.5, 1.8, 0.7, 0.9, 0xb8b4aa, -0.2, 2, 8);
  for (const [a, e] of [[0.8, 0.1], [1.15, 0.2], [1.5, 0]]) b.cyl(fx + a, fy + 0.8, fz - e, 0.09, 1.1, 0xd8d3c8, 0.07, 10);
  for (let i = 0; i < 4; i++) b.cyl(fx - 1.4 + i * 0.5, fy, fz + 1.9, 0.22, 0.56, 0xd8d3c8, 0.22, 12);
  // Cable bridge over the water
  b.box(0, 0.86, 3.6, 7.4, 0.07, 0.34, C.concrete);
  for (const x of [-1.9, 1.9]) {
    b.box(x, 0, 3.6, 0.18, 2.3, 0.3, 0xdcd8cc);
    for (let i = 1; i < 6; i++) for (const s of [-1, 1]) {
      const g = new T.CylinderGeometry(0.006, 0.006, Math.hypot(i * 0.34, 1.45 - 0.0), 4);
      const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xeeeae0 }));
      m.position.set(x + (s * i * 0.34) / 2, 1.6, 3.6);
      m.rotation.z = -s * Math.atan2(i * 0.34, 1.45);
      world.add(m);
    }
  }
  b.box(-7, 1, 2.4, 0.07, 2.6, 0.07, C.yellow);
  b.box(-6.5, 3.5, 2.4, 2.2, 0.05, 0.05, C.yellow);
  b.block(-6.8, 1, 2.8, 1, 1.2, 0.8, C.concrete, 0, 4, 4);
  const spin: T.Object3D[] = [];
  for (const [x, z] of [[8.6, -3.4], [9.4, -1.2], [7.6, -5.2]]) turbine(b, world, spin, x, h(x, z) - 0.05, z, 0.6);
  life.push(() => spin.forEach((s) => (s.rotation.z += 0.014)));
  driver(c, c.plan.roads[0], 0xe9e3d6, 0.02, 0xc9973f);
}

// IT: server halls in the mountain, a campus of glass, at night.
function it(c: Ctx) {
  const { b, world, life } = c;
  const [x, y, z] = [-3.2, 1, -3.2];
  for (let i = 0; i < 4; i++) b.block(x + i * 1.02, y, z + (i % 2) * 0.2, 0.9, 0.5, 2.2, C.dark, 0, 2, 3);
  for (let i = 0; i < 4; i++) {
    const strip = new T.Mesh(new T.BoxGeometry(0.72, 0.012, 2), new T.MeshStandardMaterial({ color: 0x8fe0ff, emissive: 0x4fc0ff, emissiveIntensity: 1.4 }));
    strip.position.set(x + i * 1.02, y + 0.51, z + (i % 2) * 0.2);
    world.add(strip);
    life.push((t) => ((strip.material as T.MeshStandardMaterial).emissiveIntensity = 1 + Math.sin(t * 1.2 + i * 1.7) * 0.5));
  }
  for (const [tx, tz, tw, th] of [[4.4, -1.6, 0.9, 2.5], [5.6, -0.6, 0.8, 1.8], [3.8, 0.1, 0.7, 1.4], [6.6, -2.4, 0.8, 2.2]]) b.block(tx, 1, tz, tw, th, tw, 0x4d6470, 0.4, Math.round(th * 4), 4);
  for (const [dx, dz] of [[-5.4, 0.6], [-6.2, 1.6]]) {
    b.box(dx, 1, dz, 0.06, 1.6, 0.06, 0xb7bdc0);
    b.put(new T.SphereGeometry(0.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0xdfe2e2, dx, 2.6, dz);
  }
  town(c.b, c.h, [[-1, 3], [0.4, 2.6], [2, 3.2], [-2.4, 2.4]]);
  crowd(b, 4.6, 1, 1, 12, 2, 5);
  driver(c, c.plan.roads[0], 0xe9e3d6, 0.03);
}

// Science: a research station in the snow, with domes and a big dish.
function realfag(c: Ctx) {
  const { b, world, life, h } = c;
  const [x, y, z] = [1.2, 1, -2.2];
  for (let i = 0; i < 4; i++) b.block(x - 3 + i * 1.3, y + 0.2, z + (i % 2) * 0.9, 1, 0.4, 0.6, i % 2 ? C.red : C.ochre, 0.1, 1, 5);
  for (let i = 0; i < 16; i++) b.cyl(x - 3.4 + (i % 8) * 0.8, y, z + (i > 7 ? 0.9 : 0), 0.02, 0.22, C.tar, 0.02, 5);
  for (const [dx, dz, s] of [[-7, -1.4, 0.6], [-6, -3.2, 0.48], [7.2, -0.6, 0.54]]) {
    const dy = h(dx, dz) - 0.02;
    b.cyl(dx, dy, dz, s, s * 0.9, 0xe9e7df, s, 20);
    b.put(new T.SphereGeometry(s, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xf3f1ea, dx, dy + s * 0.9, dz);
  }
  const dish = new T.Group();
  const bowl = new T.Mesh(new T.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, 0.8), new T.MeshStandardMaterial({ color: 0xece9e0, side: T.DoubleSide, flatShading: true }));
  bowl.scale.set(1.1, 0.5, 1.1);
  bowl.rotation.x = Math.PI;
  bowl.position.y = 0.7;
  dish.add(bowl);
  dish.rotation.x = -0.7;
  dish.position.set(4.6, 2.5, 0.6);
  b.cyl(4.6, 1, 0.6, 0.2, 1.3, 0xd2d0c8, 0.09, 10);
  world.add(dish);
  life.push((t) => (dish.rotation.z = Math.sin(t * 0.1) * 0.3));
  const ship = ferry(0xa8392c);
  shuttle(c, ship, [-1.6, 11], [-0.4, 6.4], 0.06);
  driver(c, c.plan.roads[0], C.dark, 0.03);
}

// Economics: a business district on the water.
function okonomi(c: Ctx) {
  const { b } = c;
  const towers: number[][] = [[-2.4, -3, 1, 3.2], [-1, -3.4, 0.9, 4.2], [0.3, -3, 1.1, 3.4], [1.7, -3.5, 0.9, 4.8], [3, -3, 1, 3], [-3.6, -1.6, 0.9, 2], [4.2, -1.6, 0.9, 2.4]];
  towers.forEach(([x, z, w, th], i) => {
    const hex = [0x8ba6ad, 0xd3cfc4, 0x6f8b94, 0xe0dbcd, 0x7f98a0, 0xcfc8b8, 0x93acb2][i];
    b.block(x, 1, z, w, th, w * 0.8, hex, 0.04 * i, Math.round(th * 4.2), 5);
    b.box(x, 1 + th, z, w * 0.5, 0.1, w * 0.4, C.dark, 0.04 * i);
  });
  // The exchange: stone, steps and columns
  const [ex, ey, ez] = [-0.2, 1, -0.6];
  b.box(ex, ey, ez, 2.3, 0.1, 1.1, C.concrete);
  b.box(ex, ey + 0.1, ez - 0.15, 2, 0.62, 0.7, C.plaster);
  columns(b, ex, ey + 0.1, ez + 0.36, 1.9, 0.62, 8, 0, C.plaster);
  b.box(ex, ey + 0.72, ez + 0.05, 2.1, 0.07, 1, C.plaster);
  b.roof(ex, ey + 0.79, ez + 0.05, 2.1, 1, 0.26, C.plaster);
  crowd(b, ex, ey, ez + 1.4, 22, 3, 3);
  [[3.4, 5.6], [4.6, 6.4], [-3.4, 5.6], [-4.8, 6.6]].forEach(([x, z]) => b.block(x, 0.34, z, 1, 0.6, 0.7, C.plaster, 0.3, 2, 6));
  shuttle(c, ferry(0xe6e0d2), [0.2, 10.6], [0.6, 4], 0.1);
  driver(c, c.plan.roads[0], C.dark, 0.03);
  driver(c, c.plan.roads[0], 0xe9e3d6, 0.022, undefined, 0.9);
}

// Law and police: a courthouse on the square, with patrol cars.
function jus(c: Ctx) {
  const { b } = c;
  const [x, y, z] = [0.4, 1, -2.8];
  b.box(x, y, z, 3.6, 0.14, 1.9, C.concrete);
  b.block(x, y + 0.14, z - 0.2, 3.1, 1.1, 1.1, C.plaster, 0, 3, 14);
  columns(b, x, y + 0.14, z + 0.72, 3, 1.1, 10, 0, C.plaster);
  b.box(x, y + 1.24, z + 0.05, 3.3, 0.1, 1.6, C.plaster);
  b.roof(x, y + 1.34, z + 0.05, 3.3, 1.6, 0.42, C.plaster);
  b.box(x, y, z + 2.2, 3, 0.02, 1.9, 0xc9c0ad);
  b.cyl(x, y, z + 2.2, 0.26, 0.1, C.concrete, 0.26, 14);
  b.cyl(x, y + 0.1, z + 2.2, 0.05, 0.36, C.slate, 0.05, 8);
  crowd(b, x, y, z + 2.2, 28, 2.6, 7);
  const [px, py, pz] = [6.2, 1, -0.4];
  b.block(px, py, pz, 1.9, 1, 1, 0x7d868c, -0.4, 3, 9);
  b.box(px, py + 1, pz, 2, 0.05, 1.1, C.dark, -0.4);
  b.box(px - 0.2, py, pz + 1.1, 1.3, 0.01, 0.7, C.road, -0.4);
  const [rx, ry, rz] = [-6.2, 1, -1.4];
  b.block(rx, ry, rz, 1.6, 0.7, 0.9, 0xa49a88, 0.3, 2, 7);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    b.box(rx + Math.cos(a) * 1.5, ry, rz + Math.sin(a) * 1.15, 0.26, 0.38, 0.04, 0xb9b4a8, -a + Math.PI / 2);
  }
  town(b, c.h, [[-3.4, 2.8], [-2, 3.2], [3, 3], [4.4, 2.6], [5.6, 3.4]]);
  c.plan.roads.slice(0, 2).forEach((r, i) => driver(c, r, 0xf0ece2, 0.028 + i * 0.01, 0x1f3a66, i * 0.4));
}

// Society: a town hall, a market, a newspaper house and housing.
function samfunn(c: Ctx) {
  const { b } = c;
  const [x, y, z] = [0, 1, -2.6];
  b.block(x - 0.9, y, z, 1.2, 2.5, 0.8, C.brick, 0, 8, 5);
  b.block(x + 0.9, y, z, 1.2, 2.9, 0.8, C.brick, 0, 9, 5);
  b.block(x, y, z + 0.6, 3, 0.7, 1, C.brick, 0, 2, 12);
  for (let i = 0; i < 12; i++) {
    const [mx, mz] = [x - 1.3 + (i % 4) * 0.84, z + 2.2 + Math.floor(i / 4) * 0.7];
    b.box(mx, y + 0.14, mz, 0.5, 0.02, 0.4, [C.red, 0xdcd4c0, C.ochre][i % 3]);
    b.box(mx, y, mz, 0.42, 0.14, 0.32, C.tar);
  }
  crowd(b, x, y, z + 2.8, 34, 3.2, 9);
  [[5, -1.8, 1.6], [6.4, -0.6, 1.3], [5, 0, 1.1], [-5, -1.6, 1.5], [-6.4, -0.4, 1.2]].forEach(([ax, az, ah], i) => b.block(ax, 1, az, 1.1, ah, 0.7, [C.plaster, 0xc9a071, 0xb9c0ba][i % 3], 0.3 * (i % 2), Math.round(ah * 3.4), 5));
  b.block(-3.6, 1, 2.6, 1, 0.9, 0.8, 0x6f8b94, 0.2, 3, 5);
  b.box(-3.6, 1.9, 2.6, 0.04, 0.9, 0.04, 0xcfcfc8);
  town(b, c.h, [[4.6, 3], [6, 2.4], [7.2, 3.2], [-6.6, 2.8]]);
  driver(c, c.plan.roads[0], 0xa8392c, 0.022);
}

// Languages and literature: a library with a roof like an open book.
function sprak(c: Ctx) {
  const { b } = c;
  const [x, y, z] = [0.4, 1, -2.4];
  b.block(x, y, z, 3.4, 0.9, 1.7, C.plaster, -0.1, 3, 16);
  for (const s of [-1, 1]) {
    const leaf = new T.BoxGeometry(1.86, 0.06, 2).rotateZ(s * 0.26);
    b.put(leaf, 0xefe9da, x + s * 0.88, y + 1.14, z, -0.1);
  }
  b.box(x, y + 0.9, z, 0.08, 0.1, 2, C.roof, -0.1);
  crowd(b, x, y, z + 1.7, 18, 2.6, 6);
  for (let i = 0; i < 9; i++) {
    const [sx, sz] = [-3.6 + i * 0.94, 2 + (i % 2) * 0.1];
    b.block(sx, 1, sz, 0.76, 0.5 + hash(i, 3) * 0.5, 0.6, [C.red, C.ochre, C.white, 0x7f6a5a][i % 4], 0, 2, 3);
    b.roof(sx, 1 + 0.5 + hash(i, 3) * 0.5, sz, 0.62, 0.82, 0.22, C.roof, Math.PI / 2);
  }
  const [lx, lz] = [-7.2, 5];
  const ly = c.h(lx, lz);
  b.cyl(lx, ly, lz, 0.24, 1.3, 0xece6d8, 0.16, 12);
  b.cyl(lx, ly + 1.3, lz, 0.17, 0.2, C.red, 0.16, 12);
  b.put(new T.ConeGeometry(0.2, 0.2, 12), C.roof, lx, ly + 1.6, lz);
  driver(c, c.plan.roads[0], 0xe9e3d6, 0.02);
}

// History: a stave church, a ship on the shore, mounds and a dig.
function historie(c: Ctx) {
  const { b, h } = c;
  const [x, y, z] = [1.6, 1, -3];
  const tar = 0x33261f;
  for (const [w, top, ry] of [[1.5, 0.5, 0], [1.1, 1, 0], [0.72, 1.5, 0]] as [number, number, number][]) {
    b.box(x, y + top - 0.5, z, w, 0.52, w * 0.74, 0x4a3426, ry);
    b.roof(x, y + top + 0.02, z, w * 0.84, w * 1.06, w * 0.52, tar, Math.PI / 2);
  }
  b.box(x, y + 1.96, z, 0.26, 0.3, 0.26, 0x4a3426);
  b.put(new T.ConeGeometry(0.2, 0.74, 4), tar, x, y + 2.62, z, Math.PI / 4);
  // Viking ship drawn up on the shore
  const hull = new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-1.5, 0.5), new T.Vector2(-1.1, 0.12), new T.Vector2(1.1, 0.12), new T.Vector2(1.5, 0.5), new T.Vector2(1.3, 0.2), new T.Vector2(0.9, 0), new T.Vector2(-0.9, 0), new T.Vector2(-1.3, 0.2)]), { depth: 0.4, bevelEnabled: false });
  hull.translate(0, 0, -0.2);
  b.put(hull, 0x5a4230, -3.2, 0.36, 6.2, 0.5);
  b.box(-3.2, 0.42, 6.2, 2.1, 0.12, 0.42, 0x5a4230, 0.5);
  b.cyl(-3.2, 0.5, 6.2, 0.018, 0.95, C.tar, 0.018, 5);
  // Burial mounds and a ruin
  for (const [mx, mz, s] of [[-6.4, 1.6, 0.8], [-5, 2.4, 0.56], [-7, 3, 0.5]]) b.put(new T.SphereGeometry(s, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x7c8a5a, mx, h(mx, mz) - 0.04, mz);
  for (const [dx, dz, w, th] of [[0, 0, 2, 0.9], [-0.9, 0.7, 0.2, 0.6], [0.9, 0.7, 0.2, 0.74], [0.3, 1.4, 1.2, 0.34]]) b.box(5.6 + dx, 1, -1.8 + dz, w, th, 0.18, 0xa49a88);
  for (let i = 0; i < 4; i++) b.box(4.8 + i * 0.46, 1.02, 2.2 + (i % 2) * 0.46, 0.34, 0.02, 0.34, 0x6e5a44);
  crowd(b, 5.4, 1, 2.3, 7, 1.2, 5);
  town(b, h, [[-2, 1.4], [-0.8, 2], [0.4, 1.4]]);
}

// Art, music and stage: a house sloping into the water, a hall and a sculpture park.
function kunst(c: Ctx) {
  const { b } = c;
  const wedge = new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-2.6, 0), new T.Vector2(2.6, 0), new T.Vector2(1, 1.5), new T.Vector2(-0.4, 1.1)]), { depth: 2.2, bevelEnabled: false });
  wedge.translate(0, 0, -1.1);
  b.put(wedge, 0xefeade, -3.4, 0.32, 5.4, 0.6);
  b.block(-3.1, 0.34, 5.1, 1, 1.5, 1, C.glass, 0.6, 5, 4);
  const [x, y, z] = [3.8, 1, -2.2];
  b.block(x, y, z, 2.4, 1.1, 1.5, 0xb9794f, -0.3, 3, 10);
  b.put(new T.CylinderGeometry(1.1, 1.3, 0.4, 24), 0xc7c1b2, x, y + 1.3, z);
  for (const [a, e, s, hx] of [[-3, -3, 0.34, C.red], [-1.6, -2.4, 0.26, C.ochre], [-2.4, -1, 0.3, 0xe6e0d2], [-0.6, -1, 0.22, C.red]] as [number, number, number, number][]) {
    b.cyl(a, 1, e, s * 0.14, s * 2, C.slate, s * 0.1, 6);
    b.put(new T.IcosahedronGeometry(s, 0), hx, a, 1 + s * 2.3, e);
  }
  for (let i = 0; i < 5; i++) {
    const r = 0.5 + i * 0.28;
    b.put(new T.TorusGeometry(r, 0.05, 4, 24, Math.PI).rotateX(Math.PI / 2), 0xd6cfbe, 6.6, 1.02, 3);
  }
  crowd(b, 6.6, 1, 2.7, 16, 1.6, 8);
  crowd(b, -1.6, 1, -2, 10, 3, 3);
  town(b, c.h, [[1, 1.6], [2.2, 2.2], [3.6, 1.8]]);
  shuttle(c, ferry(0x2c4650), [0.6, 10.6], [0.8, 4.6], 0.09);
}

// Film and media: a studio lot at night, with a TV mast and a lit screen.
function film(c: Ctx) {
  const { b, world, life } = c;
  for (const [x, z] of [[-3.6, -2.6], [-1.2, -3], [1.2, -2.8]]) {
    b.box(x, 1, z, 2, 1, 1.5, 0x8b8678);
    b.put(new T.CylinderGeometry(0.76, 0.76, 2, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), 0x9c9686, x, 2, z);
  }
  const screen = new T.Mesh(new T.BoxGeometry(2.6, 1.4, 0.04), new T.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffe2ae, emissiveIntensity: 1.5 }));
  screen.position.set(5.2, 2.2, -1);
  screen.rotation.y = -0.3;
  world.add(screen);
  life.push((t) => ((screen.material as T.MeshStandardMaterial).emissiveIntensity = 1.3 + Math.sin(t * 2.3) * 0.2 + Math.sin(t * 5.1) * 0.1));
  b.box(5.2, 1, -1.1, 2.7, 0.5, 0.05, C.dark, -0.3);
  for (let i = 0; i < 10; i++) b.box(4.2 + (i % 5) * 0.46, 1, 0.2 + Math.floor(i / 5) * 0.5, 0.3, 0.12, 0.16, [C.red, 0x3f5f5a, C.white][i % 3], -0.3);
  const [mx, mz] = [-7.2, -3.4];
  const my = c.h(mx, mz);
  b.cyl(mx, my, mz, 0.22, 2.8, 0xd9d4c8, 0.05, 8);
  b.cyl(mx, my + 2.1, mz, 0.26, 0.2, 0xeee9dd, 0.26, 10);
  // A street set with a camera crane
  for (let i = 0; i < 6; i++) b.block(-3.8 + i * 0.7, 1, 2.6, 0.6, 0.7 + (i % 3) * 0.2, 0.3, [C.red, C.white, C.ochre][i % 3], 0, 2, 2);
  b.box(-1.4, 1, 3.4, 0.05, 0.9, 0.05, C.dark);
  b.box(-1, 1.86, 3.4, 1.2, 0.04, 0.04, C.dark);
  crowd(b, -1.6, 1, 3.6, 12, 2, 4);
  driver(c, c.plan.roads[0], 0xe9e3d6, 0.024);
}

// Sport: a ski jump, a stadium and skiers on the trails, in winter.
function idrett(c: Ctx) {
  const { b, world, life } = c;
  // Ski jump down the hillside
  const jump = new T.Shape([new T.Vector2(0, 3.2), new T.Vector2(0.14, 3.2), new T.Vector2(1.2, 1.3), new T.Vector2(2.4, 0.5), new T.Vector2(3.2, 0.34), new T.Vector2(3.2, 0), new T.Vector2(0, 0)]);
  const g = new T.ExtrudeGeometry(jump, { depth: 0.5, bevelEnabled: false });
  g.translate(-1.6, 0, -0.25);
  b.put(g, 0xece7dc, -5.2, 0.98, -3.2, -0.9);
  b.block(-6.2, 4, -4.5, 0.5, 0.5, 0.5, C.brick, -0.9, 2, 3);
  // Stadium
  const [x, y, z] = [3.6, 1, -1.8];
  b.put(new T.CylinderGeometry(2.3, 2.5, 0.46, 32).scale(1.3, 1, 0.92), 0xb6b2a8, x, y + 0.23, z);
  b.put(new T.CylinderGeometry(1.74, 1.74, 0.5, 32).scale(1.3, 1, 0.92), C.track, x, y + 0.25, z);
  b.put(new T.CylinderGeometry(1.3, 1.3, 0.52, 32).scale(1.3, 1, 0.92), C.pitch, x, y + 0.25, z);
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    b.put(new T.BoxGeometry(0.1, 0.04, 0.1), [C.red, 0xdcd4c0, 0x3f5f5a][i % 3], x + Math.cos(a) * 2.7, y + 0.47, z + Math.sin(a) * 1.9);
  }
  b.block(3.6, 1, 2.6, 2.6, 0.9, 1, 0xdcd8cc, 0, 2, 12);
  const trail: [number, number][] = [[-8, 3], [-4, 1.6], [-1, 3], [1.6, 4.4], [5, 5.6], [8, 4.4]];
  for (let i = 0; i < 6; i++) {
    const sk = new T.Group();
    const body = part(new T.CapsuleGeometry(0.04, 0.12, 3, 6), [0xa24b38, 0x2f4f6a, 0xcbb385][i % 3]);
    body.position.y = 0.13;
    body.rotation.z = -0.25;
    sk.add(body);
    world.add(sk);
    life.push((t) => {
      const p = along(trail, t * 0.03 + i * 0.28);
      sk.position.set(p.x, c.h(p.x, p.z), p.z);
      sk.rotation.y = p.ry;
    });
  }
  crowd(b, 3.6, 1, 3.6, 16, 2.6, 2);
  town(b, c.h, [[-3, 4.4], [-1.8, 5], [-4.4, 5.2]]);
}

// Nature, farming and sea: fields, forest, a greenhouse and fish farms.
function natur(c: Ctx) {
  const { b, world } = c;
  const [x, y, z] = [-4.4, 1, -1.6];
  b.block(x, y, z - 1, 1.5, 0.66, 0.8, C.red, 0.2, 1, 6);
  b.roof(x, y + 0.66, z - 1, 0.9, 1.6, 0.46, C.roof, 0.2 + Math.PI / 2);
  b.house(x + 1.6, y, z - 1.2, C.white, 0.2, 1.3);
  b.cyl(x - 1.1, y, z - 1.2, 0.2, 1, 0xd9d4c8, 0.2, 14);
  for (let i = 0; i < 7; i++) b.box(x + 1 + (i % 2) * 0.08, y - 0.03, z + 0.5 + i * 0.52, 5.2, 0.05, 0.46, [C.field, C.field2, 0xa5a15c][i % 3], 0.2);
  for (let i = 0; i < 12; i++) {
    const [cx, cz] = [x - 1.8 + hash(i, 3) * 1.4, z + 1 + hash(3, i) * 3];
    b.box(cx, y + 0.05, cz, 0.16, 0.08, 0.07, i % 3 ? 0xece6d8 : C.trunk, hash(i, 9) * 3);
    b.put(new T.IcosahedronGeometry(0.035, 0), C.trunk, cx + 0.09, y + 0.12, cz);
  }
  b.box(5.4, 1, -2.2, 1.9, 0.5, 0.9, 0xc4d8d2, 0.3);
  b.roof(5.4, 1.5, -2.2, 1, 2, 0.34, 0xd8e4de, 0.3 + Math.PI / 2);
  for (let i = 0; i < 18; i++) b.box(6 + (i % 6) * 0.4, 1, 0.6 + Math.floor(i / 6) * 0.3, 0.32, 0.14, 0.14, 0x9a7a4e, 0);
  for (const [fx, fz] of [[0.2, 7], [1.2, 8], [-0.8, 8.6], [0.4, 9.6], [1.5, 10.2], [-0.9, 10.4]]) {
    const ring = new T.Mesh(new T.TorusGeometry(0.4, 0.018, 6, 28), new T.MeshStandardMaterial({ color: 0x2a2f2e, roughness: 0.6 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(fx, 0.05, fz);
    world.add(ring);
  }
  shuttle(c, ferry(0x2c4650), [2, 6], [1.2, 11], 0.08);
  driver(c, c.plan.roads[0], 0xa8392c, 0.02);
}

// Tourism: a cruise ship, a hotel on the slope and a cable car to the top.
function reiseliv(c: Ctx) {
  const { b, world, life, h } = c;
  const liner = new T.Group();
  const hull = part(new T.BoxGeometry(3.2, 0.3, 0.6), 0x263a44);
  hull.position.y = 0.15;
  liner.add(hull);
  for (let i = 0; i < 4; i++) {
    const deck = part(new T.BoxGeometry(2.8 - i * 0.36, 0.14, 0.52), 0xf1ece0);
    deck.position.set(-0.06 * i, 0.37 + i * 0.14, 0);
    liner.add(deck);
  }
  const funnel = part(new T.CylinderGeometry(0.08, 0.1, 0.26, 10), 0xa8392c);
  funnel.position.set(-0.5, 1.06, 0);
  liner.add(funnel);
  shuttle(c, liner, [0.2, 9.8], [0.3, 5], 0.05);
  const [x, y, z] = [4.8, 1, -1.4];
  [0, 1, 2].forEach((i) => b.block(x + i * 0.2, y + i * 0.5, z - i * 0.9, 2.5, 0.5, 0.8, C.plaster, -0.3, 2, 13));
  b.box(4.8, 1, 1, 1.5, 0.02, 0.8, 0x6fa6ae, -0.3);
  crowd(b, 3.6, 1, 0.8, 14, 2, 2);
  const [ax, az, bx, bz] = [-3.4, 0.6, -6.8, -7.2];
  const [ay, by] = [h(ax, az) + 0.4, h(bx, bz) + 0.3];
  b.block(ax, ay - 0.4, az, 0.6, 0.4, 0.5, C.plaster, 0, 1, 3);
  b.block(bx, by - 0.3, bz, 0.7, 0.34, 0.5, C.white, 0, 1, 3);
  const span = new T.Vector3(bx - ax, by - ay, bz - az);
  const wire = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, span.length(), 4), new T.MeshStandardMaterial({ color: 0x2f3431 }));
  wire.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  wire.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), span.clone().normalize());
  world.add(wire);
  const cab = part(new T.BoxGeometry(0.16, 0.12, 0.12), 0xa8392c);
  world.add(cab);
  life.push((t) => {
    const u = (Math.sin(t * 0.14) + 1) / 2;
    cab.position.set(lerp(ax, bx, u), lerp(ay, by, u) - 0.08, lerp(az, bz, u));
  });
  [[3.2, 6.6, 1.57], [3.2, 5.9, 1.57], [-3, 6.6, 1.57], [-3, 5.9, 1.57]].forEach(([rx, rz, r], i) => b.rorbu(rx, 0.44, rz, r, i % 2 ? C.ochre : C.red));
  [[6.4, 5.4], [7.2, 4.4], [-5.4, 3.4], [-6.4, 2.6]].forEach(([hx, hz]) => b.house(hx, h(hx, hz) - 0.02, hz, C.tar, 0.4, 1, C.sod));
}

// Vocational colleges: workshops, a shipyard and trucks.
function fagskole(c: Ctx) {
  const { b } = c;
  const [x, y, z] = [-3.8, 1, -2.2];
  [0, 1, 2].forEach((i) => {
    b.box(x + i * 1.6, y, z, 1.4, 0.7, 2, [C.steel, 0xb8b4aa, 0x8f9a98][i]);
    b.roof(x + i * 1.6, y + 0.7, z, 1.44, 2.04, 0.3, C.roof);
    b.box(x + i * 1.6, y, z + 1.01, 0.7, 0.46, 0.02, C.dark);
  });
  b.cyl(x - 0.5, y + 0.7, z - 0.8, 0.07, 0.9, 0xd8d3c8, 0.05, 8);
  // Shipyard: a hull on the slip under a gantry crane
  const hull = new T.BoxGeometry(2.6, 0.7, 0.9);
  b.put(hull, 0x35505c, 3.8, 0.74, 6.4, 1.3);
  b.box(3.8, 1.09, 6.4, 1.1, 0.4, 0.7, 0xdcd8cc, 1.3);
  b.box(2.6, 0.34, 5.6, 0.1, 2.6, 0.1, C.yellow, 1.3);
  b.box(4.8, 0.34, 7, 0.1, 2.6, 0.1, C.yellow, 1.3);
  b.box(3.7, 2.92, 6.3, 3.2, 0.14, 0.14, C.yellow, 0.54);
  for (let i = 0; i < 10; i++) b.box(6.2 + (i % 5) * 0.56, 1, 0.8 + Math.floor(i / 5) * 0.34, 0.5, 0.28, 0.26, [C.red, 0x3f5f5a, C.ochre, 0x5f7f88][i % 4]);
  b.block(5.4, 1, -2.6, 2, 1, 1.1, C.brick, -0.2, 3, 10);
  crowd(b, 0, 1, 0.8, 16, 3, 6);
  town(b, c.h, [[-6.6, 3], [-5.2, 3.6], [-7.2, 1.8]]);
  driver(c, c.plan.roads[0], 0xc9973f, 0.018);
  driver(c, c.plan.roads[0], 0xe9e3d6, 0.024, undefined, 0.8);
}

const pad = (x: number, z: number, r: number, y = 1) => ({ x, z, r, y });

export const WORLDS = {
  norge: { plan: P_NORGE_HELSE.norge, build: norge },
  helse: { plan: P_NORGE_HELSE.helse, build: helse },
  laerer: { build: laerer, plan: <Plan>{ mood: "host", peaks: 0.5, forest: 1.1, fjord: [[-9, 14], [-9.4, 9], [-8.4, 6.4]], roads: [[[-9, 2.8], [-3, 2.2], [2, 3.4], [9, 4.6]], [[2, 3.4], [1.4, 1.2]]], pads: [pad(0.6, -1.4, 5), pad(-6, 2, 2.6, 0.95), pad(7.4, 2, 2.6)] } },
  teknologi: { build: teknologi, plan: <Plan>{ sides: 4, peaks: 1.1, forest: 0.7, fjord: [[0, 14], [0, 3.6], [-0.4, 0.4], [-2.6, -4]], roads: [[[-9, 1.4], [-3, 1], [3.6, 0.8], [9, 1.2]]], pads: [pad(4.8, -1, 3.8), pad(-6.8, 2.6, 2.1), pad(-3.2, -5.8, 2.6)] } },
  it: { build: it, plan: <Plan>{ sides: 6, mood: "natt", peaks: 1, forest: 0.8, fjord: [[1, 14], [0.4, 8.6], [-0.2, 6]], roads: [[[-9, 1.9], [-3, 1.4], [3, 2], [9, 1.2]]], pads: [pad(-1.6, -2.6, 4.4), pad(5, -1, 3.6), pad(-5.8, 1, 2)] } },
  realfag: { build: realfag, plan: <Plan>{ mood: "vinter", peaks: 1.2, forest: 0.08, fjord: [[-1.4, 14], [-0.6, 8], [-0.2, 3.4]], roads: [[[-6, 0.2], [-0.2, 0.2], [5, 1.8]]], pads: [pad(0.6, -1.6, 4.6), pad(4.6, 0.8, 1.9)] } },
  okonomi: { build: okonomi, plan: <Plan>{ sides: 4, mood: "sommer", peaks: 0.55, forest: 0.45, fjord: [[0.2, 14], [0.4, 7.4], [0.4, 3.6]], roads: [[[-9, 1.8], [-3, 1.5], [3, 1.6], [9, 1.5]], [[-3.4, 1.5], [-3.6, 5]]], pads: [pad(0.4, -2, 6), pad(3.8, 6, 2.4, 0.34), pad(-3.9, 6, 2.4, 0.34)] } },
  jus: { build: jus, plan: <Plan>{ peaks: 0.8, forest: 0.8, fjord: [[-8, 14], [-8, 10], [-7, 8]], roads: [[[-9, 1.9], [-1, 1.6], [4, 1.9], [9, 2]], [[4, 1.9], [5.8, 0.8]]], pads: [pad(0.4, -1.8, 4.4), pad(6.2, -0.2, 2.2), pad(-6.2, -1.4, 2.4)] } },
  samfunn: { build: samfunn, plan: <Plan>{ mood: "sommer", peaks: 0.6, forest: 0.7, fjord: [[8, 14], [8.4, 9.4], [7, 7.4]], roads: [[[-9, 1.8], [-2, 1.5], [4, 1.6], [9, 2]]], pads: [pad(0, -1.4, 4.8), pad(5.6, -0.8, 2.4), pad(-5.6, -0.8, 2.4)] } },
  sprak: { build: sprak, plan: <Plan>{ mood: "host", peaks: 0.7, forest: 1, fjord: [[-8.4, 14], [-6, 8], [-3.6, 6]], roads: [[[-9, 3.4], [-3, 3.2], [3, 3.1], [9, 3.4]]], pads: [pad(0.4, -1.8, 4.2), pad(0, 2.2, 4.4)] } },
  historie: { build: historie, plan: <Plan>{ peaks: 0.9, forest: 1.1, sides: 8, fjord: [[-1.2, 14], [-1.4, 8.6], [-1.2, 5.2]], roads: [[[-8, 0], [-2, 0.2], [3, -0.2], [8, 0.8]]], pads: [pad(1.6, -3, 2.5), pad(-3.2, 6.2, 2.1, 0.34), pad(5.6, -1.2, 2.2), pad(5.4, 2.4, 1.5)] } },
  kunst: { build: kunst, plan: <Plan>{ peaks: 0.7, forest: 0.75, fjord: [[1, 14], [1, 8.6], [0.8, 3.8]], roads: [[[-8, 0.4], [-1, 0.1], [3, 0.6], [8, 0.9]]], pads: [pad(-3.4, 5.4, 3, 0.34), pad(3.8, -1.8, 3.1), pad(-1.8, -2, 2.8), pad(6.6, 3, 2)] } },
  film: { build: film, plan: <Plan>{ sides: 6, mood: "natt", peaks: 0.7, forest: 0.5, fjord: [[8, 14], [8, 9.6], [7, 8]], roads: [[[-8, 1.2], [0, 0.8], [8, 1.4]]], pads: [pad(-1.2, -2.4, 4.4), pad(5, -0.2, 3), pad(-2, 3, 3.2)] } },
  idrett: { build: idrett, plan: <Plan>{ mood: "vinter", peaks: 1, forest: 0.8, fjord: [[8.4, 14], [8.6, 10], [8, 8.6]], roads: [[[-2, 4], [3, 4.2], [9, 3.6]]], pads: [pad(3.6, -0.8, 4.6), pad(3.6, 3, 2.2)] } },
  natur: { build: natur, plan: <Plan>{ mood: "sommer", peaks: 0.8, forest: 1.2, fjord: [[0.6, 14], [0.8, 8.6], [0.4, 5.2]], roads: [[[-9, -3.6], [-3, -2.8], [2, 0.8], [8, 0]]], pads: [pad(-3.4, 0.2, 4.6), pad(6.2, -0.4, 3.2)] } },
  reiseliv: { build: reiseliv, plan: <Plan>{ mood: "sommer", peaks: 1.3, forest: 1, fjord: [[0.2, 14], [0.3, 8], [0.2, 2.4]], roads: [[[-3, 1.4], [0, 0.4], [3, 1.6]]], pads: [pad(5, -1.8, 3.2), pad(-3.4, 0.6, 1.5), pad(3.2, 6.2, 1.4, 0.34), pad(-3, 6.2, 1.4, 0.34)] } },
  fagskole: { build: fagskole, plan: <Plan>{ sides: 4, peaks: 0.7, forest: 0.6, fjord: [[1, 14], [1, 9], [0.6, 4]], roads: [[[-8, 0.3], [0, 0.2], [4, 3], [5, 5.2]], [[0, 0.2], [8, 0.2]]], pads: [pad(-2.4, -2.2, 3.6), pad(3.8, 6.4, 2.6, 0.34), pad(6.2, -0.8, 3.4)] } },
} satisfies Record<string, { plan: Plan; build: (c: Ctx) => void }>;

export type WorldName = keyof typeof WORLDS;

// A flight through a world: each stop is one job, seen from close up.
// Figures with motion recorded from real people, loaded when the tour starts. Each one
// is the same character dressed for the job, with a tool in the hand where it helps.
export type Cast = {
  clip: string; at: [number, number, number]; face: [number, number]; parent?: string; speed?: number; under?: boolean;
  /** Moves along a path: distance covered per second, and where it is at a distance. */
  pace?: number; path?: (d: number) => [number, number]; start?: number;
  /** Left out on small screens, to keep the tour light there. */
  wide?: boolean;
  /** Seated at a desk: the arms come down from the wheel of the seated clip to rest on it. */
  desk?: boolean;
  shirt: number; legs: number; skin?: number; hair?: number;
  hat?: "hard" | "cap" | "beanie" | "sunhat" | "theatre" | "fedora" | "hair"; hatHex?: number; vest?: boolean; coat?: boolean; tool?: "hammer" | "wrench" | "chalk" | "clipboard";
};

const SKIN = { a: 0xffffff, b: 0xe6cfc0, c: 0x9c7560 };
const onHall = (lx: number, lz: number) => inBuilding(HALL.x, HALL.z, HALL.ry, lx, lz);
const onWard = (lx: number, lz: number) => inBuilding(WARD.x, WARD.z, WARD.ry, lx, lz);

export const CAST: Partial<Record<WorldName, Cast[]>> = {
  norge: [
    // Biologist kneeling in the boat, reaching for the net
    { clip: "Kneeling", at: [1.05, 0.11, 7.7], face: [0.4, 8], shirt: 0xd87a2e, legs: 0xd87a2e, hat: "cap", hatHex: 0x2f3f46, vest: true, skin: SKIN.a },
    // Captain in the chair at the wheel, a deckhand kneeling at the lines
    { clip: "Driving", at: [0, 0.34, 4.14], face: [0, 3.7], shirt: 0x233a4a, legs: 0x233a4a, hat: "cap", hatHex: 0xf1ede2, skin: SKIN.b },
    { clip: "Kneeling", at: [0.04, 0.262, 3.66], face: [0.1, 3.4], shirt: 0xc98a3a, legs: 0x3a4a5a, hat: "beanie", hatHex: 0xa23a2c, skin: SKIN.c, speed: 0.8 },
    // Site: the architect explains the drawing, a builder works on the scaffold
    { clip: "Inspecting", at: [7.04, 0.95, 3.24], face: [7, 3], shirt: 0x2f4f6a, legs: 0x3a3f46, hat: "hard", hatHex: 0xf0efe8, skin: SKIN.a, tool: "clipboard" },
    { clip: "Kneeling", at: [8.25, 1.77, 1.84], face: [8.34, 2.2], shirt: 0xe07a2a, legs: 0x3a4a5a, hat: "hard", hatHex: 0xd9a441, vest: true, tool: "hammer", skin: SKIN.c, speed: 1.3 },
    // Ward: the doctor at the bedside, a nurse beside the next bed
    { clip: "Inspecting", under: true, at: [onWard(0.03, 0.02)[0], WARD.y + 0.014, onWard(0.03, 0.02)[1]], face: onWard(0.03, -0.22), shirt: 0xf6f4ee, legs: 0x33475c, coat: true, hat: "theatre", hatHex: 0x8fb7c4, skin: SKIN.a, speed: 0.7 },
    { clip: "Talking", under: true, at: [onWard(-0.42, -0.12)[0], WARD.y + 0.014, onWard(-0.42, -0.12)[1]], face: onWard(0, -0.22), shirt: 0x6f9f96, legs: 0x6f9f96, hat: "theatre", hatHex: 0x4f7f76, skin: SKIN.c, speed: 0.7 },
    { clip: "Talking", under: true, at: [onWard(0.36, -0.42)[0], WARD.y + 0.014, onWard(0.36, -0.42)[1]], face: onWard(0, -0.22), shirt: 0x8a5a4a, legs: 0x2f3a4a, hat: "beanie", hatHex: 0x4a5a6a, skin: SKIN.a, speed: 0.75 },
    // Lecture hall: the lecturer talks to the class
    { clip: "Talking", at: [onHall(0.32, -0.2)[0], 1.012, onHall(0.32, -0.2)[1]], face: onHall(0, 0.29), shirt: 0x7a5a6e, legs: 0x3a3f46, hat: "fedora", hatHex: 0x4a3a2c, skin: SKIN.a, tool: "chalk" },
    // Coach at the side of the track
    { clip: "Talking", at: [-5.75, 1.14, -2.5], face: [-6.3, -2.9], shirt: 0x2d5a8a, legs: 0x2d5a8a, hat: "cap", hatHex: 0xeee9dd, skin: SKIN.b, tool: "clipboard" },
    // Three runners on the lane, at their own pace
    { clip: "Running", at: [0, 1.145, 0], face: [0, 1], path: onTrack, pace: 0.62, start: 0, speed: 1.05, shirt: 0xc5472e, legs: 0x23262b, hat: "cap", hatHex: 0xf1ede2, skin: SKIN.c },
    { clip: "Running", at: [0, 1.145, 0], face: [0, 1], path: onTrack, pace: 0.58, start: 1.7, speed: 1, shirt: 0xd9a441, legs: 0x23262b, hat: "beanie", hatHex: 0x2f4f6a, skin: SKIN.a },
    { clip: "Running", at: [0, 1.145, 0], face: [0, 1], path: onTrack, pace: 0.54, start: 3.4, speed: 0.95, shirt: 0x3f5f5a, legs: 0x23262b, hat: "cap", hatHex: 0x2f3f46, skin: SKIN.b },
    // Engineer kneeling at the turbine door
    { clip: "Kneeling", at: [-10.08, 1.48, -2.08], face: [-10.2, -2.4], shirt: 0xd9a441, legs: 0x3a3f46, hat: "hard", hatHex: 0xf0efe8, vest: true, tool: "wrench", skin: SKIN.a, speed: 0.9 },
    // Farm: the agronomist with the sheep, the tractor on the field
    { clip: "Petting", at: [-5.95, 0.92, 4.92], face: [-5.72, 4.92], shirt: 0x3f6a4c, legs: 0x4a5d7a, hat: "sunhat", hatHex: 0xd8c98a, skin: SKIN.b },
    { clip: "Driving", parent: "traktor", at: [-0.14, 0.2, 0], face: [1, 0], shirt: 0x7a4a3a, legs: 0x3a4a5a, hat: "cap", hatHex: 0xd8c98a, skin: SKIN.a },
    // Stage: singer and dancer
    { clip: "Singing", at: [-4.5, 0.58, 5.9], face: [-4.9, 6.8], shirt: 0xb24a6a, legs: 0x23262b, hat: "fedora", hatHex: 0x23201e, skin: SKIN.c },
    { clip: "Rumba", at: [-4.95, 0.5, 6.5], face: [-4.5, 5.9], shirt: 0x7a5a8e, legs: 0x2b3040, hat: "cap", hatHex: 0xf1ede2, skin: SKIN.b, speed: 0.9 },
    { clip: "Rumba", at: [-4.35, 0.5, 6.62], face: [-4.5, 5.9], shirt: 0x3f8a7a, legs: 0x3a3f46, hat: "beanie", hatHex: 0xc5472e, skin: SKIN.c, speed: 1.1 },
    { clip: "Rumba", at: [-4.05, 0.58, 5.82], face: [-4.6, 6.8], shirt: 0xc9973f, legs: 0x3a2a20, hat: "beanie", hatHex: 0x2f4f6a, skin: SKIN.a },
  ],
};

export type Stop = { from: [number, number, number]; look: [number, number, number]; title: string; text: string; slug: string; light?: number; dive?: boolean; via?: [number, number, number]; inside?: boolean; ground?: boolean };

const inW = (lx: number, y: number, lz: number): [number, number, number] => { const [x, z] = inBuilding(WARD.x, WARD.z, WARD.ry, lx, lz); return [x, WARD.y + y, z]; };
const inH = (lx: number, y: number, lz: number): [number, number, number] => { const [x, z] = inBuilding(HALL.x, HALL.z, HALL.ry, lx, lz); return [x, HALL.y + y, z]; };

export const TOURS: Partial<Record<WorldName, Stop[]>> = {
  norge: [
    { title: "Biolog", text: "Tar prøver av fisk og vann.", slug: "biolog", look: [1, 0.26, 7.72], from: [2.3, 0.72, 8.9] },
    { title: "Kaptein", text: "Fører skipet trygt mellom havnene.", slug: "kaptein", look: [0, 0.42, 3.85], from: [1.5, 0.9, 3.2] },
    { title: "Arkitekt", text: "Tegner bygg før de blir bygd.", slug: "arkitekt", look: [6.85, 1.14, 3.15], from: [7.5, 1.6, 4.3] },
    { title: "Lege", text: "Stiller diagnoser og behandler pasienter.", slug: "lege", look: inW(0, 0.2, -0.24), via: [6.9, 1.45, -0.5], from: inW(0.66, 0.36, 0.5), inside: true, dive: true, light: 0xfff2e2 },
    { title: "Lærer", text: "Underviser og følger opp elever.", slug: "laerer", look: inH(0.32, 0.2, -0.3), via: inH(0, 0.42, 1.3), from: inH(-0.14, 0.5, 0.3), inside: true },
    { title: "Idrettstrener", text: "Legger treningsplaner og veileder utøvere.", slug: "trener", look: [-5.95, 1.27, -2.65], from: [-4.9, 1.66, -1.2] },
    { title: "Sivilingeniør", text: "Utvikler og vedlikeholder tekniske anlegg.", slug: "sivilingenior", look: [-10.1, 1.62, -2.1], from: [-10.9, 2.05, -0.9] },
    { title: "Agronom", text: "Driver gård med jord, dyr og avlinger.", slug: "agronom", look: [-6.05, 1.06, 4.5], from: [-6.2, 1.55, 6.1] },
    { title: "Musiker", text: "Lager og fremfører musikk.", slug: "musiker", light: 0xffa873, look: [-4.4, 0.92, 5.9], from: [-4.85, 1.12, 7.75] },
  ],
};
