// Starts a world on a canvas. The sun and the shadows are fixed to the model and the
// camera moves around it, so shadows are drawn once and never again. That, and a
// sharpness that drops on slow devices, is what keeps the water and trees smooth.

import * as T from "three";
import { Batch, plinth, R, edgeAt, heightOf, terrain, trees, type Life, type Mood } from "./worldKit";
import { CAST, TOURS, WORLDS, type Cast, type Stop, type WorldName } from "./worlds";

export type { Stop, WorldName };

const FIGURE = 0.0017;

const LIGHT: Record<Mood, { sun: number; power: number; at: [number, number, number]; sky: number; ground: number; fill: number; exposure: number; glow: number }> = {
  kveld: { sun: 0xffc98f, power: 4.2, at: [-20, 12, 13], sky: 0xdfe7ea, ground: 0x6d6a58, fill: 1.15, exposure: 0.96, glow: 0.9 },
  sommer: { sun: 0xfff0d8, power: 3.6, at: [-12, 22, 12], sky: 0xe6f0f4, ground: 0x7f8468, fill: 1.5, exposure: 0.95, glow: 0.25 },
  host: { sun: 0xffb97c, power: 3.8, at: [-18, 14, 10], sky: 0xe2dccf, ground: 0x6f604a, fill: 1.2, exposure: 0.95, glow: 0.8 },
  vinter: { sun: 0xffe3cc, power: 2.6, at: [-22, 9, 14], sky: 0xdbe6f0, ground: 0xa9b6c2, fill: 1.7, exposure: 0.92, glow: 1 },
  natt: { sun: 0x9db7e8, power: 1.5, at: [-16, 18, 8], sky: 0xa3b6dc, ground: 0x46506a, fill: 1.35, exposure: 1.15, glow: 2 },
};

// Finds where the skull really is, seen from the head bone: its centre, size and brow line.
function measureHead(figure: T.Object3D, head: T.Object3D) {
  const box = new T.Box3();
  const v = new T.Vector3();
  figure.traverse((o) => {
    const m = o as T.SkinnedMesh;
    if (!m.isSkinnedMesh || !/Body/.test(m.name)) return;
    const index = m.skeleton.bones.indexOf(head as T.Bone);
    const inverse = m.skeleton.boneInverses[index];
    const { position, skinIndex, skinWeight } = m.geometry.attributes;
    for (let i = 0; i < position.count; i++) {
      for (let k = 0; k < 4; k++) {
        if (skinIndex.getComponent(i, k) === index && skinWeight.getComponent(i, k) > 0.6) box.expandByPoint(v.fromBufferAttribute(position, i).applyMatrix4(inverse));
      }
    }
  });
  const size = box.getSize(new T.Vector3());
  return { x: (box.min.x + box.max.x) / 2, z: (box.min.z + box.max.z) / 2, width: size.x, depth: size.z, brow: box.max.y - size.y * 0.3 };
}

// Dresses a figure for its job: clothes take the job's colours, and the hard hat and
// vest are only worn where the work needs them.
function dress(figure: T.Object3D, c: Cast) {
  let head: T.Object3D | undefined;
  let hand: T.Object3D | undefined;
  let hips: T.Object3D | undefined;
  let chest: T.Object3D | undefined;
  figure.traverse((o) => {
    const m = o as T.SkinnedMesh;
    if (!m.isSkinnedMesh) return;
    // Each part has its own skeleton. Anything worn follows the body's.
    if (/Body/.test(m.name)) {
      const bone = (name: RegExp) => m.skeleton.bones.find((b) => name.test(b.name));
      head = bone(/Head(_\d+)?$/);
      hand = bone(/RightHand(_\d+)?$/);
      // Not every joint moves skin on this mesh, but all of them sit above the head.
      head?.traverseAncestors((up) => {
        if (/Hips(_\d+)?$/.test(up.name)) hips = up;
        if (/Spine2(_\d+)?$/.test(up.name)) chest = up;
      });
    }
    m.frustumCulled = false;
    const part = /Shirt/.test(m.name) ? "shirt" : /Pants/.test(m.name) ? "pants" : /Helmet/.test(m.name) ? "helmet" : /Vest/.test(m.name) ? "vest" : /Hair/.test(m.name) ? "hair" : /Body/.test(m.name) ? "body" : "other";
    if (part === "helmet") m.visible = c.hat === "hard";
    if (part === "hair") m.visible = !c.hat;
    const look = (m.material as T.MeshStandardMaterial).clone();
    // The body is open under the vest, so it stays on and becomes part of the shirt.
    if (part === "shirt" || part === "pants" || (part === "vest" && !c.vest)) {
      look.map = null;
      look.color.setHex(part === "pants" ? c.legs : c.shirt);
    }
    if (part === "shirt" || part === "pants" || part === "vest") look.side = T.DoubleSide;
    if (part === "body" || part === "hair") look.color.setHex(part === "body" ? (c.skin ?? 0xffffff) : (c.hair ?? 0xffffff));
    m.material = look;
  });
  const add = (bone: T.Object3D | undefined, g: T.BufferGeometry, hex: number, p: [number, number, number], r: [number, number, number] = [0, 0, 0]) => {
    if (!bone) return;
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: hex, roughness: 0.7 }));
    m.position.set(...p);
    m.rotation.set(...r);
    m.frustumCulled = false;
    bone.add(m);
  };
  const hex = c.hatHex ?? 0x2f3f46;
  if (c.coat) {
    // The skirt of a long coat, hanging from the hips, and a stethoscope round the neck.
    const skirt = new T.CylinderGeometry(17, 24, 62, 20, 1, true).scale(1.05, 1, 0.82);
    add(hips, skirt, c.shirt, [0, -20, 0]);
    const tail = (hips as T.Object3D | undefined)?.children.at(-1) as T.Mesh | undefined;
    if (tail) tail.material = new T.MeshStandardMaterial({ color: c.shirt, roughness: 0.7, side: T.DoubleSide });
    add(chest, new T.TorusGeometry(10.5, 0.65, 8, 26), 0x25282b, [0, 12, 6.5], [1.05, 0, 0]);
    add(chest, new T.CylinderGeometry(0.6, 0.6, 15, 6), 0x25282b, [3, 0, 12.4], [0.1, 0, 0.1]);
    add(chest, new T.CylinderGeometry(2.1, 2.1, 1.2, 12), 0xc4c8c8, [3.7, -8, 12.9], [1.4, 0, 0]);
  }
  // Hats are fitted to the head itself: measured here, so they sit right from every side.
  const crown = new T.Group();
  if (head) {
    const fit = measureHead(figure, head);
    crown.position.set(fit.x, fit.brow - 9.4, fit.z);
    crown.scale.set(fit.width / 23, 1, fit.depth / 23);
    head.add(crown);
  }
  // Hats sit low on the brow, the way they are worn.
  if (c.hat === "cap") {
    add(crown, new T.SphereGeometry(11.6, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), hex, [0, 9.4, -0.4]);
    add(crown, new T.CylinderGeometry(11.7, 11.8, 2.6, 18), hex, [0, 9.8, -0.4]);
    add(crown, new T.BoxGeometry(14.5, 0.9, 9.5), 0x1f1f1f, [0, 9.2, 12], [0.2, 0, 0]);
  }
  if (c.hat === "beanie") {
    add(crown, new T.SphereGeometry(12, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hex, [0, 8, -0.4]);
    add(crown, new T.CylinderGeometry(12.3, 12.3, 4, 18), hex, [0, 8.2, -0.4]);
  }
  if (c.hat === "theatre") {
    add(crown, new T.SphereGeometry(12, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), hex, [0, 8.6, -0.8]);
    add(crown, new T.CylinderGeometry(12.1, 12.1, 2.6, 18), hex, [0, 8.6, -0.8]);
  }
  if (c.hat === "sunhat") {
    add(crown, new T.SphereGeometry(11.8, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), hex, [0, 10, -0.4]);
    add(crown, new T.CylinderGeometry(18, 18.5, 1, 22), hex, [0, 9.8, -0.4]);
  }
  if (c.hat === "fedora") {
    add(crown, new T.CylinderGeometry(9.8, 11.4, 9, 18), hex, [0, 14.6, -0.4]);
    add(crown, new T.CylinderGeometry(16, 16, 1, 22), hex, [0, 10.2, -0.4]);
    add(crown, new T.CylinderGeometry(11.5, 11.5, 2.2, 18), 0x1a1a1a, [0, 11.4, -0.4]);
  }
  if (c.tool === "hammer") {
    add(hand, new T.CylinderGeometry(1.2, 1.2, 28, 8), 0x8a5b3e, [0, 8, 4], [1.4, 0, 0]);
    add(hand, new T.BoxGeometry(5, 5, 12), 0x4a4f54, [0, 10, 17], [1.4, 0, 0]);
  }
  if (c.tool === "wrench") add(hand, new T.BoxGeometry(3, 26, 5), 0x9aa0a0, [0, 14, 3]);
  if (c.tool === "chalk") add(hand, new T.CylinderGeometry(0.9, 0.9, 8, 6), 0xffffff, [0, 9, 3]);
  if (c.tool === "clipboard") add(hand, new T.BoxGeometry(20, 26, 1.4), 0xf1ede2, [0, 12, 5], [0.5, 0, 0.2]);
}

export type WorldOptions = { canvas: HTMLCanvasElement; host: HTMLElement; world: WorldName; still: boolean; small: boolean; onReady: () => void; keep?: boolean; paused?: { current: boolean }; hold?: { current: boolean }; onStop?: (stop: Stop | null, done: boolean) => void };

export function startWorld({ canvas, host, world: name, still, small, onReady, keep = false, paused, hold, onStop }: WorldOptions) {
  const { plan, build } = WORLDS[name];
  const mood = LIGHT[plan.mood ?? "kveld"];
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: keep });
  let sharpness = Math.min(window.devicePixelRatio, small ? 1.5 : 1.75);
  renderer.setPixelRatio(sharpness);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = mood.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(20, 1, 24, 200);

  scene.add(new T.HemisphereLight(mood.sky, mood.ground, mood.fill));
  const sun = new T.DirectionalLight(mood.sun, mood.power);
  sun.position.set(...mood.at);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1536 : 3072);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const lamp = new T.PointLight(0xffe3bd, 0, 3.2, 1.2);
  scene.add(lamp);
  const rim = new T.DirectionalLight(0x9db8c8, 0.9);
  rim.position.set(16, 7, -12);
  scene.add(rim);

  const h = heightOf(plan);
  const world = new T.Group();
  scene.add(world);
  world.add(terrain(plan, h, small), plinth(plan.sides));

  const b = new Batch();
  const life: Life[] = [];
  trees(b, h, plan, Math.round((small ? 130 : 260) * (plan.forest ?? 1)));
  build({ world, b, h, plan, life });
  b.meshes(world, mood.glow);

  // The fjord: facets move in the vertex shader, so the water costs next to nothing.
  const timeU = { value: 0 };
  const seaPos: number[] = [];
  const [rings, segs] = small ? [26, 90] : [36, 130];
  const ring = (a: number, s: number) => {
    const t = (s / segs) * Math.PI * 2 + (a % 2) * (Math.PI / segs);
    const r = (a / rings) * (R - 0.04) * edgeAt(t, plan.sides);
    return [Math.cos(t) * r, 0, Math.sin(t) * r];
  };
  for (let a = 0; a < rings; a++) {
    for (let s = 0; s < segs; s++) {
      const q = [ring(a, s), ring(a + 1, s), ring(a + 1, s + 1), ring(a, s + 1)];
      seaPos.push(...q[0], ...q[2], ...q[1], ...q[0], ...q[3], ...q[2]);
    }
  }
  const seaGrid = new T.BufferGeometry();
  seaGrid.setAttribute("position", new T.Float32BufferAttribute(seaPos, 3));
  seaGrid.computeVertexNormals();
  const seaMat = new T.MeshStandardMaterial({ color: plan.mood === "vinter" ? 0x5f8796 : plan.mood === "natt" ? 0x1d3346 : 0x2f6470, roughness: 0.4, metalness: 0.15 });
  // Calm water: the surface stays flat and only the light on it drifts slowly.
  seaMat.onBeforeCompile = (s) => {
    s.uniforms.uT = timeU;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vSea;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvSea = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uT;\nvarying vec3 vSea;").replace(
      "#include <normal_fragment_maps>",
      "#include <normal_fragment_maps>\nnormal = normalize(normal + vec3(sin(vSea.x*2.1+uT*0.22)*0.018 + sin(vSea.z*3.7-uT*0.17)*0.012, 0.0, cos(vSea.z*2.7+uT*0.19)*0.016));",
    );
  };
  const sea = new T.Mesh(seaGrid, seaMat);
  sea.position.y = 0.03;
  sea.receiveShadow = true;
  world.add(sea);

  // The cut face of the water, so the fjord does not end in a gap above the plinth.
  const cut = new T.Mesh(new T.CylinderGeometry(R - 0.035, R - 0.035, 0.95, plan.sides || 128, 1, true), new T.MeshStandardMaterial({ color: plan.mood === "vinter" ? 0x4a6e7c : plan.mood === "natt" ? 0x16283a : 0x24505c, roughness: 0.5, side: T.DoubleSide }));
  cut.position.y = -0.445;
  if (plan.sides) cut.rotation.y = Math.PI / 2;
  world.add(cut);
  renderer.shadowMap.needsUpdate = true;

  let tall = 1;
  const resize = () => {
    const [w, hh] = [host.clientWidth, host.clientHeight];
    tall = hh;
    renderer.setSize(w, hh, false);
    camera.aspect = w / hh;
    camera.updateProjectionMatrix();
  };

  // The flight: the camera follows a curve through the stops, and hands back softly.
  const stops = TOURS[name] ?? [];
  const MOVE = 2.6;
  const HOLD = 2.8;
  let tour: { path: T.CatmullRomCurve3; looks: T.CatmullRomCurve3; time: number; shown: number; focused: number; index: number[] } | null = null;
  let landing: { pos: T.Vector3; look: T.Vector3; time: number } | null = null;
  const lookNow = new T.Vector3(0, 4.4, 0);
  const lerpZoom = (fov: number, near: number) => {
    if (camera.fov === fov && camera.near === near) return;
    camera.fov = fov;
    camera.near = near;
    camera.updateProjectionMatrix();
  };
  const lift = (v: [number, number, number], s: Stop): [number, number, number] => (s.ground ? [v[0], v[1] + h(v[0], v[2]), v[2]] : v);
  // Shadows: tighter around the stop in view, so they stay sharp up close.
  const focus = (at: T.Vector3 | null, reach: number) => {
    sun.target.position.copy(at ?? new T.Vector3());
    sun.position.set(...mood.at).add(sun.target.position);
    sun.target.updateMatrixWorld();
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach });
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
  };
  const sharpen = (on: boolean) => {
    const wanted = on ? Math.min(window.devicePixelRatio, 2) : sharpness;
    renderer.setPixelRatio(wanted);
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    if (small) return;
    sun.shadow.mapSize.setScalar(on ? 4096 : 3072);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  };
  // Figures with recorded motion arrive only when someone starts the tour.
  const mixers: T.AnimationMixer[] = [];
  let castDone = false;
  const loadCast = async () => {
    const cast = CAST[name];
    if (castDone || !cast) return;
    castDone = true;
    const [{ GLTFLoader }, { clone }] = await Promise.all([import("three/examples/jsm/loaders/GLTFLoader.js"), import("three/examples/jsm/utils/SkeletonUtils.js")]);
    const gltf = await new GLTFLoader().loadAsync("/figurer/figur.glb");

    // Clips were recorded on bodies of different sizes. Measuring how low the feet go in
    // each one tells how far to lift the figure, so the soles meet the ground.
    const lifts = new Map<string, number>();
    const liftFor = (clip: T.AnimationClip) => {
      const known = lifts.get(clip.name);
      if (known !== undefined) return known;
      const probe = clone(gltf.scene);
      probe.scale.setScalar(FIGURE);
      const feet: T.Object3D[] = [];
      probe.traverse((o) => {
        if (/(Foot|ToeBase)$/.test(o.name)) feet.push(o);
      });
      const mixer = new T.AnimationMixer(probe);
      mixer.clipAction(clip).play();
      const at = new T.Vector3();
      let low = Infinity;
      for (let i = 0; i <= 24; i++) {
        mixer.setTime((clip.duration * i) / 24);
        probe.updateMatrixWorld(true);
        for (const f of feet) low = Math.min(low, f.getWorldPosition(at).y);
      }
      const lift = 0.004 - low;
      lifts.set(clip.name, lift);
      return lift;
    };
    for (const c of cast) {
      const figure = clone(gltf.scene);
      figure.scale.setScalar(FIGURE);
      // Feet on the ground, wherever the ground happens to be at that spot.
      const clip = gltf.animations.find((a) => a.name === c.clip);
      const sits = c.clip === "Driving";
      const lift = clip && !sits ? liftFor(clip) : 0;
      const ground = (x: number, z: number) => (c.under ? c.at[1] : Math.max(c.at[1], h(x, z))) + lift;
      figure.position.set(c.at[0], c.parent ? c.at[1] : ground(c.at[0], c.at[2]), c.at[2]);
      const home = (c.parent && world.getObjectByName(c.parent)) || world;
      figure.rotation.y = Math.atan2(c.face[0] - (c.parent ? 0 : c.at[0]), c.face[1] - (c.parent ? 0 : c.at[2]));
      dress(figure, c);
      home.add(figure);
      if (!clip) continue;
      const mixer = new T.AnimationMixer(figure);
      const action = mixer.clipAction(clip);
      action.timeScale = c.speed ?? 1;
      action.time = (c.at[0] * 7.3 % 1 + 1) % 1 * clip.duration;
      action.play();
      mixers.push(mixer);
      if (c.path && c.pace) {
        const path = c.path;
        const [pace, start] = [c.pace, c.start ?? 0];
        life.push((now) => {
          const d = now * pace + start;
          const [x, z] = path(d);
          const [nx, nz] = path(d + 0.03);
          figure.position.set(x, ground(x, z), z);
          figure.rotation.y = Math.atan2(nx - x, nz - z);
        });
      }
    }
  };

  const play = async () => {
    await loadCast().catch(() => {});
    if (!stops.length) return;
    if (paused) paused.current = false;
    landing = null;
    const spots = [camera.position.clone()];
    const aims = [lookNow.clone()];
    const index: number[] = [];
    for (const s of stops) {
      const look = new T.Vector3(...lift(s.look, s));
      if (s.via) {
        spots.push(new T.Vector3(...s.via));
        aims.push(look.clone());
      }
      spots.push(new T.Vector3(...lift(s.from, s)));
      aims.push(look);
      index.push(spots.length - 1);
    }
    sharpen(true);
    tour = {
      path: new T.CatmullRomCurve3(spots, false, "catmullrom", 0.35),
      looks: new T.CatmullRomCurve3(aims, false, "catmullrom", 0.35),
      time: 0,
      shown: -1,
      focused: -1,
      index,
    };
    wake();
  };
  const leave = () => {
    if (!tour) return;
    tour = null;
    landing = { pos: camera.position.clone(), look: lookNow.clone(), time: 0 };
    lamp.intensity = 0;
    canvas.style.opacity = "";
    sharpen(false);
    focus(null, 16);
    onStop?.(null, true);
  };

  const shot = keep;
  const aim = { x: 0, y: 0, spin: 0 };
  const now = { x: 0, y: 0, spin: 0, scroll: 0 };
  let dragging = false;
  let lastX = 0;
  const onMove = (e: PointerEvent) => {
    if (tour) return;
    if (dragging) {
      aim.spin += (e.clientX - lastX) * 0.006;
      lastX = e.clientX;
    } else if (e.pointerType === "mouse") {
      aim.x = e.clientX / window.innerWidth - 0.5;
      aim.y = e.clientY / window.innerHeight - 0.5;
    }
  };
  const onDown = (e: PointerEvent) => {
    if (tour) return;
    dragging = true;
    lastX = e.clientX;
    canvas.classList.add("grabbing");
  };
  const onUp = () => {
    dragging = false;
    canvas.classList.remove("grabbing");
  };

  let t = 3;
  let lastT = t;
  const frame = () => {
    now.x += (aim.x - now.x) * 0.05;
    now.y += (aim.y - now.y) * 0.05;
    now.spin += (aim.spin - now.spin) * 0.08;
    now.scroll += (Math.min(1.2, Math.max(0, window.scrollY) / tall) - now.scroll) * (still ? 1 : 0.12);

    const step = Math.max(0, t - lastT);
    lastT = t;
    if (tour) {
      const seg = MOVE + HOLD;
      // While a stop is being read aloud, the camera waits at it instead of flying on.
      const at = Math.floor(tour.time / seg);
      tour.time = hold?.current && tour.shown === at ? Math.min(tour.time + step, (at + 1) * seg - 0.001) : tour.time + step;
      const i = Math.floor(tour.time / seg);
      if (i >= stops.length) {
        leave();
      } else {
        const local = tour.time - i * seg;
        const x = Math.min(1, local / MOVE);
        const s = x * x * (3 - 2 * x);
        const end = tour.index[i];
        const begin = i ? tour.index[i - 1] : 0;
        const u = (begin + (end - begin) * s) / (tour.path.points.length - 1);
        tour.path.getPoint(u, camera.position);
        // A little lift between stops, so the flight clears what is in the way.
        if (!stops[i].via) camera.position.y += Math.sin(x * Math.PI) * 1.9;
        // Never below the ground, wherever the curve goes.
        const leaving = i > 0 && stops[i - 1].dive && x < 0.34;
        if (!leaving && (!stops[i].inside || x < 0.45)) camera.position.y = Math.max(camera.position.y, h(camera.position.x, camera.position.z) + 0.42);
        // A soft dissolve through the door of a room built below ground.
        let seen = 1;
        if (stops[i].dive) seen = x < 0.3 ? 1 : x < 0.42 ? 1 - (x - 0.3) / 0.12 : x < 0.66 ? 0 : x < 0.8 ? (x - 0.66) / 0.14 : 1;
        if (leaving || (i > 0 && stops[i - 1].dive && x < 0.46)) seen = x < 0.1 ? 1 - x / 0.1 : x < 0.34 ? 0 : (x - 0.34) / 0.12;
        canvas.style.opacity = seen.toFixed(2);
        tour.looks.getPoint(u, lookNow);
        camera.lookAt(lookNow);
        lerpZoom(stops[i].inside && x > 0.7 ? 58 : camera.aspect < 1 ? 50 : 34, 0.06);
        const [vw, vh] = [host.clientWidth, host.clientHeight];
        if (camera.aspect > 1) camera.setViewOffset(vw, vh, -vw * 0.13, 0, vw, vh);
        else camera.setViewOffset(vw, vh, 0, vh * 0.15, vw, vh);
        if (tour.focused !== i) {
          tour.focused = i;
          focus(new T.Vector3(...lift(stops[i].look, stops[i])), 9);
        }
        // The rooms have their own warm light, which follows the camera in.
        lamp.intensity = stops[i].inside ? Math.max(0, x * 3 - 1.4) * 1.1 : 0;
        lamp.position.copy(camera.position);
        const stageLight = stops[i].light;
        if (stageLight !== undefined) {
          lamp.color.setHex(stageLight);
          lamp.intensity = x * (stops[i].dive ? 1.7 : 3);
          lamp.position.set(lookNow.x, lookNow.y + (stops[i].dive ? 0.42 : 0.9), lookNow.z + (stops[i].dive ? 0.3 : 0.6));
        } else if (stops[i].inside) lamp.color.setHex(0xffe3bd);
        if (x > 0.72 && tour.shown !== i) {
          tour.shown = i;
          onStop?.(stops[i], false);
        } else if (x < 0.1 && tour.shown === i - 1 && i > 0 && local > 0.2) {
          onStop?.(null, false);
        }
      }
    }
    if (!tour) {
      if (camera.view?.enabled) camera.clearViewOffset();
      lerpZoom(20, 24);
      const dist = 76 * Math.max(1, 1.02 / camera.aspect) * (shot ? 0.92 : 1);
      const turn = -0.2 + Math.sin(t * 0.08) * 0.13 + now.spin + now.scroll * 0.9 + now.x * 0.08;
      const up = 20 - now.y * 2 + now.scroll * 8 + Math.sin(t * 0.4) * 0.12;
      camera.position.set(Math.sin(-turn) * dist + Math.cos(turn) * now.x * 2.4, up, Math.cos(turn) * dist);
      lookNow.set(0, shot ? 1.2 : (camera.aspect < 1 ? 11 : 4.4) + now.scroll * 5, 0);
      if (landing) {
        landing.time += step;
        const x = Math.min(1, landing.time / 2);
        const e = x * x * (3 - 2 * x);
        camera.position.lerpVectors(landing.pos, camera.position, e);
        lookNow.lerpVectors(landing.look, lookNow, e);
        if (x >= 1) landing = null;
      }
      camera.lookAt(lookNow);
    }
    timeU.value = t;
    for (const m of mixers) m.update(step);
    for (const f of life) f(t);
    renderer.render(scene, camera);
  };

  let raf = 0;
  let frames = 0;
  let slow = 0;
  let visible = true;
  let last = performance.now();
  const loop = (at: number) => {
    raf = 0;
    if (!visible || document.hidden || paused?.current) return;
    const spent = at - last;
    t += Math.min(0.05, spent / 1000);
    last = at;
    // Slow device: draw a little softer rather than stutter.
    if (++frames > 45) {
      if (slow / frames > 0.3 && sharpness > 1) {
        sharpness = Math.max(1, sharpness - 0.25);
        renderer.setPixelRatio(sharpness);
        renderer.setSize(host.clientWidth, host.clientHeight, false);
      }
      frames = slow = 0;
    }
    if (spent > 24) slow++;
    frame();
    raf = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (still) return void frame();
    if (!raf && visible && !document.hidden && !paused?.current) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    wake();
  });
  io.observe(host);
  const ro = new ResizeObserver(() => {
    resize();
    frame();
  });
  ro.observe(host);
  resize();
  frame();
  onReady();
  wake();

  if (!still) {
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("scroll", wake, { passive: true });

  const stop = () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    document.removeEventListener("visibilitychange", wake);
    window.removeEventListener("scroll", wake);
    scene.traverse((o) => {
      const m = o as T.Mesh;
      m.geometry?.dispose();
      (m.material as T.Material | undefined)?.dispose?.();
    });
    renderer.dispose();
  };
  return { stop, wake, play, leave, canFly: stops.length > 0 };
}
