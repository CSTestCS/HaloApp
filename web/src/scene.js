// Renderer, lighting, staging platform, camera framing, armor effects.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { makeMaterials, applyFinish, plane } from './parts.js';
import { buildSpartan, applySpartan } from './spartan.js';
import { buildElite, applyElite } from './elite.js';
import { SPECIES, FINISHES, EFFECTS, findItem, color } from './catalog.js';
import { emblemCanvas } from './emblem.js';
import { applyPose, SPARTAN_POSES, ELITE_POSES } from './poses.js';
import { syncModelMaterials } from './models.js';

const QUALITY = {
  low: { ratio: 1, aa: false, fps: 30 },
  balanced: { ratio: 1.5, aa: true, fps: 60 },
  high: { ratio: 2, aa: true, fps: 60 },
};

// camera framing targets: [height of look target, distance, height of camera]
const FOCUS = {
  spartan: {
    full: [0.98, 5.1, 1.15], head: [1.73, 1.9, 1.78], chest: [1.4, 2.6, 1.52], shoulderL: [1.5, 2.3, 1.62],
    shoulderR: [1.5, 2.3, 1.62], arms: [1.15, 2.9, 1.3], legs: [0.55, 3.2, 0.8],
  },
  elite: {
    full: [1.05, 6.0, 1.3], head: [1.72, 2.0, 1.8], chest: [1.45, 3.3, 1.65], arms: [1.3, 3.8, 1.45], legs: [0.55, 3.8, 0.85],
  },
};
const FOCUS_YAW = { shoulderL: -1.0, shoulderR: 1.0, arms: -0.35 };

export class Stage {
  constructor(canvas, quality = 'balanced') {
    this.canvas = canvas;
    this.q = QUALITY[quality] || QUALITY.balanced;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.q.aa, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.q.ratio));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
    this.lookAt = new THREE.Vector3(0, 1, 0);
    this.camTarget = { look: 1, dist: 4, h: 1.2 };
    this.camCur = { look: 1, dist: 4, h: 1.2 };
    this.panX = 0; // horizontal framing offset so the model sits between the menus

    this.lights();
    this.platform();

    this.M = makeMaterials();
    this.turn = new THREE.Group();
    this.scene.add(this.turn);
    this.yaw = 0.35; this.yawVel = 0; this.yawTarget = null;
    this.zoom = 1;
    this.effect = null;
    this.clock = new THREE.Clock();
    this.paused = false;
    this.lastFrame = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  lights() {
    const s = this.scene;
    s.add(new THREE.HemisphereLight(0x9fc8ff, 0x1a1410, 0.55));
    const key = new THREE.DirectionalLight(0xfff1dc, 2.2); key.position.set(2.5, 4, 3.5); s.add(key);
    const rim = new THREE.DirectionalLight(0x58d8ff, 2.6); rim.position.set(-3, 2.5, -3.5); s.add(rim);
    const rim2 = new THREE.DirectionalLight(0x8fb4ff, 1.2); rim2.position.set(3.5, 1.5, -2.5); s.add(rim2);
    const fill = new THREE.PointLight(0x2fb8ff, 3, 4, 2); fill.position.set(0, 0.25, 0.9); s.add(fill);
  }

  platform() {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(256, 256, 10, 256, 256, 256);
    grad.addColorStop(0, 'rgba(60,200,255,0.30)'); grad.addColorStop(0.55, 'rgba(30,120,170,0.12)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = 'rgba(120,225,255,0.55)'; g.lineWidth = 3;
    for (const r of [235, 200]) { g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.stroke(); }
    g.lineWidth = 6; g.strokeStyle = 'rgba(120,225,255,0.8)';
    for (let i = 0; i < 24; i++) {
      const a0 = (i / 24) * Math.PI * 2; g.beginPath(); g.arc(256, 256, 218, a0, a0 + 0.12); g.stroke();
    }
    g.strokeStyle = 'rgba(120,225,255,0.12)'; g.lineWidth = 1.5;
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) {
      const cx = 256 + x * 34 + (y % 2 ? 17 : 0), cy = 256 + y * 30;
      if (Math.hypot(cx - 256, cy - 256) > 190) continue;
      g.beginPath();
      for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; const px = cx + Math.cos(a) * 17, py = cy + Math.sin(a) * 17; k ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.closePath(); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.002; this.scene.add(disc);
    this.disc = disc;
    // contact shadow
    const sc = document.createElement('canvas'); sc.width = sc.height = 128;
    const sg = sc.getContext('2d'); const sgr = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
    sgr.addColorStop(0, 'rgba(0,0,0,0.75)'); sgr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = sgr; sg.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.004; this.scene.add(shadow);
    // dark floor fading out
    const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshStandardMaterial({ color: 0x05090c, roughness: 0.35, metalness: 0.6, transparent: true, opacity: 0.85 }));
    floor.rotation.x = -Math.PI / 2; this.scene.add(floor);
    // beam column behind character
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.6, 0.06, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0x46d0ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide, toneMapped: false }));
    beam.position.y = 0.03; this.scene.add(beam);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setQuality(q) {
    this.q = QUALITY[q] || QUALITY.balanced;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.q.ratio));
    this.resize();
  }

  // ---------------------------------------------------------------- character
  setCharacter(species, cfg) {
    if (this.char) this.turn.remove(this.char.root);
    this.species = species;
    const built = species === 'elite' ? buildElite(this.M) : buildSpartan(this.M);
    this.char = built;
    this.cfg = { ...cfg };
    this.yaw = 0.35; this.yawVel = 0;
    this.turn.add(built.root);
    this.applyAll();
  }

  pose(id) {
    const list = this.species === 'elite' ? ELITE_POSES : SPARTAN_POSES;
    const p = list.find((x) => x.id === id) || list[0];
    const root = this.char.root;
    root.position.y = 0;
    root.updateMatrixWorld(true);
    applyPose(this.char.rig, this.species, p);
    // ground whatever is lowest (feet, knee or fist)
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root);
    root.position.y = -bb.min.y;
  }

  applyAll() { this.update(this.cfg, null); }

  update(cfg, changed) {
    this.cfg = { ...cfg };
    const M = this.M;
    M.primary.color.set(color(cfg.primary));
    M.secondary.color.set(color(cfg.secondary));
    applyFinish(M, findItem(FINISHES, cfg.finish));
    const sp = SPECIES[this.species];
    if (this.species === 'spartan') {
      const v = findItem(sp.slots.find((s) => s.key === 'visor').items, cfg.visor);
      M.visor.color.set(v.hex); this.prismatic = !!v.prismatic;
      M.visor.emissive.set(v.hex).multiplyScalar(v.id === 'obsidian' ? 0.02 : 0.28);
      M.visor.roughness = v.id === 'obsidian' ? 0.2 : 0.06;
    } else {
      const e = findItem(sp.slots.find((s) => s.key === 'energy').items, cfg.energy);
      M.glow.color.set(e.hex);
      const sk = findItem(sp.slots.find((s) => s.key === 'skin').items, cfg.skin);
      M.skin.color.set(sk.hex);
      this.prismatic = false;
    }
    const structural = !changed || !['primary', 'secondary', 'finish', 'visor', 'energy', 'skin', 'effect', 'emblem', 'pose'].includes(changed);
    let pos;
    if (structural) {
      pos = this.species === 'elite' ? applyElite(this.char.rig, cfg, M, changed) : applySpartan(this.char.rig, cfg, M, changed);
    }
    this.updateEmblem(cfg);
    syncModelMaterials(M);
    if (changed === 'effect' || !changed) this.setEffect(cfg.effect);
    if (changed === 'pose' || !changed) this.pose(cfg.pose);
  }

  updateEmblem(cfg) {
    const chest = this.char.rig.chest;
    const pos = chest.userData.emblem || [0, 0, 0.2];
    if (!this.emblemMesh) {
      this.emblemMesh = plane(0.075, 0.075, this.M.emblem);
      this.emblemTex = new THREE.CanvasTexture(document.createElement('canvas'));
    }
    const can = emblemCanvas({ fg: cfg.emblemFg, bg: cfg.emblemBg, fgColor: color(cfg.emblemFgColor), bgColor: color(cfg.emblemBgColor) }, 128);
    if (this.M.emblem.map) this.M.emblem.map.dispose();
    const t = new THREE.CanvasTexture(can); t.colorSpace = THREE.SRGBColorSpace;
    this.M.emblem.map = t; this.M.emblem.needsUpdate = true;
    this.emblemMesh.visible = !(cfg.emblemFg === 'none' && cfg.emblemBg === 'none');
    chest.add(this.emblemMesh);
    this.emblemMesh.position.set(pos[0], pos[1], pos[2] + 0.004);
    this.emblemMesh.rotation.set(0, pos[3] !== undefined ? pos[3] : -0.15, 0);
  }

  // ---------------------------------------------------------------- effects
  setEffect(id) {
    if (this.effect) { this.scene.remove(this.effect.obj); this.effect.dispose(); this.effect = null; }
    if (!id || id === 'none') return;
    const item = EFFECTS.find((e) => e.id === id);
    const h = this.species === 'elite' ? 2.3 : 2.0;
    this.effect = item && item.fx ? makeFx(item.fx, h) : makeEffect(id, h);
    this.scene.add(this.effect.obj);
  }

  // ---------------------------------------------------------------- camera
  focus(name) {
    const set = FOCUS[this.species] || FOCUS.spartan;
    const f = set[name] || set.full;
    this.camTarget = { look: f[0], dist: f[1], h: f[2] };
    this.focusName = name;
    this.yawTarget = FOCUS_YAW[name] !== undefined ? FOCUS_YAW[name] : (name === 'full' ? null : (this.species === 'elite' && name === 'head' ? 1.0 : 0.25));
    this.zoom = 1;
  }

  focusBone() {
    if (!this.char || !this.focusName || this.focusName === 'full') return null;
    const r = this.char.rig;
    return { head: r.head, chest: r.chest, shoulderL: r.armL, shoulderR: r.armR, arms: r.elbowL, legs: r.pelvis }[this.focusName] || null;
  }

  setPan(px) { this.panX = px; }

  drag(dx) { this.yawVel = dx * 0.012; this.yaw += dx * 0.012; this.yawTarget = null; }
  pinch(f) { this.zoom = Math.max(0.55, Math.min(1.5, this.zoom / f)); }

  loop(t) {
    requestAnimationFrame(this.loop);
    if (this.paused) return;
    const minDt = 1000 / this.q.fps - 2;
    if (t - this.lastFrame < minDt) return;
    this.lastFrame = t;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const time = this.clock.elapsedTime;

    // turntable
    if (this.yawTarget !== null) {
      let d = this.yawTarget - this.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * Math.min(1, dt * 5);
    } else {
      this.yaw += this.yawVel; this.yawVel *= 0.9;
    }
    this.turn.rotation.y = this.yaw;

    // camera easing
    const k = Math.min(1, dt * 4.5);
    for (const key of ['look', 'dist', 'h']) this.camCur[key] += (this.camTarget[key] - this.camCur[key]) * k;
    const dist = this.camCur.dist * this.zoom;
    // follow the focused body part, wherever the pose puts it
    const bone = this.focusBone();
    const want = this._want || (this._want = new THREE.Vector3());
    if (bone) {
      bone.getWorldPosition(want);
      want.y += this.focusName === 'chest' ? (this.species === 'elite' ? 0.0 : 0.33) : 0;
      if (this.focusName === 'legs') { want.y *= 0.55; }
    } else want.set(0, this.camCur.look, 0);
    if (!this._look) this._look = want.clone();
    this._look.lerp(want, k);
    this.camera.position.set(this._look.x, this._look.y + (this.camCur.h - this.camCur.look) + (dist - this.camCur.dist) * 0.1, this._look.z + dist);
    this.camera.lookAt(this._look);
    // shift framing so the model is centred in the free space between panels
    const w = window.innerWidth, h = window.innerHeight;
    if (this.panX) this.camera.setViewOffset(w, h, -this.panX, 0, w, h); else this.camera.clearViewOffset();

    // idle animation
    if (this.char) {
      const r = this.char.rig;
      const b = Math.sin(time * 1.6);
      if (!r._base) {
        r._base = {};
        for (const k of ['torso', 'head', 'armL', 'armR', 'pelvis', 'jaw']) if (r[k]) r._base[k] = { rot: r[k].rotation.clone(), pos: r[k].position.clone() };
      }
      const B = r._base;
      r.torso.rotation.x = B.torso.rot.x + b * 0.015;
      r.head.rotation.y = B.head.rot.y + Math.sin(time * 0.45) * 0.1;
      r.head.rotation.x = B.head.rot.x + Math.sin(time * 0.33) * 0.04;
      if (r.armL) { r.armL.rotation.z = B.armL.rot.z + b * 0.012; r.armR.rotation.z = B.armR.rot.z - b * 0.012; }
      if (r.jaw) r.jaw.rotation.x = B.jaw.rot.x + Math.max(0, Math.sin(time * 0.7)) * 0.08;
      r.pelvis.position.y = B.pelvis.pos.y + b * 0.005;
    }
    if (this.prismatic) { this.M.visor.color.setHSL((time * 0.08) % 1, 0.75, 0.6); this.M.visor.emissive.copy(this.M.visor.color).multiplyScalar(0.28); syncModelMaterials(this.M); }
    if (this.effect) this.effect.tick(time, dt);
    this.renderer.render(this.scene, this.camera);
  }

  /** Small JPEG of the current character, rendered from a fixed front view. */
  snapshot(size = 160) {
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
    const f = (FOCUS[this.species] || FOCUS.spartan).full;
    cam.position.set(0, f[2], f[1] * 0.9); cam.lookAt(0, f[0], 0);
    const prevYaw = this.turn.rotation.y;
    this.turn.rotation.y = 0.35;
    const rt = new THREE.WebGLRenderTarget(size, size, { colorSpace: THREE.SRGBColorSpace });
    const prevClear = this.renderer.getClearAlpha();
    this.renderer.setRenderTarget(rt);
    this.renderer.setClearColor(0x0a1a24, 1);
    this.renderer.clear();
    this.renderer.render(this.scene, cam);
    const px = new Uint8Array(size * size * 4);
    this.renderer.readRenderTargetPixels(rt, 0, 0, size, size, px);
    this.renderer.setRenderTarget(null);
    this.renderer.setClearColor(0x000000, prevClear);
    rt.dispose();
    this.turn.rotation.y = prevYaw;
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'); const img = g.createImageData(size, size);
    for (let y = 0; y < size; y++) img.data.set(px.subarray((size - 1 - y) * size * 4, (size - y) * size * 4), y * size * 4);
    g.putImageData(img, 0, 0);
    return c.toDataURL('image/jpeg', 0.8);
  }
}

// ---------------------------------------------------------------- armor effects
function spriteTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function makeEffect(id, height) {
  const obj = new THREE.Group();
  const disposables = [];
  const tex = spriteTex(); disposables.push(tex);
  const pointsMat = (col, size) => {
    const m = new THREE.PointsMaterial({ color: col, size, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    disposables.push(m); return m;
  };
  let tick = () => {};

  if (id === 'embers' || id === 'motes' || id === 'static') {
    const N = id === 'static' ? 70 : 90;
    const geo = new THREE.BufferGeometry(); disposables.push(geo);
    const pos = new Float32Array(N * 3); const seed = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      seed[i * 4] = Math.random(); seed[i * 4 + 1] = Math.random() * Math.PI * 2; seed[i * 4 + 2] = 0.2 + Math.random() * 0.45; seed[i * 4 + 3] = Math.random();
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const col = id === 'embers' ? 0xff7a2a : id === 'motes' ? 0xc8ff7a : 0x8fe6ff;
    const pts = new THREE.Points(geo, pointsMat(col, id === 'static' ? 0.05 : 0.07));
    obj.add(pts);
    tick = (t) => {
      for (let i = 0; i < N; i++) {
        const s0 = seed[i * 4], a = seed[i * 4 + 1], r = seed[i * 4 + 2], s3 = seed[i * 4 + 3];
        let x, y, z;
        if (id === 'embers') {
          const life = (t * (0.12 + s3 * 0.15) + s0) % 1;
          const rr = r * (1 - life * 0.4);
          x = Math.cos(a + life * 2) * rr; z = Math.sin(a + life * 2) * rr; y = life * height * 1.25;
        } else if (id === 'motes') {
          const aa = a + t * (0.2 + s3 * 0.4);
          x = Math.cos(aa) * (r + 0.4); z = Math.sin(aa) * (r + 0.4); y = 0.2 + s0 * height + Math.sin(t * 1.3 + a * 3) * 0.12;
        } else {
          const flick = Math.floor(t * 12 + s0 * 30);
          const h = ((Math.sin(flick * 12.9898 + i * 78.233) * 43758.5453) % 1 + 1) % 1;
          const ang = h * Math.PI * 2;
          x = Math.cos(ang) * 0.28; z = Math.sin(ang) * 0.22; y = 0.1 + ((h * 7.13) % 1) * height * 0.95;
        }
        pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      }
      geo.attributes.position.needsUpdate = true;
      if (id === 'static') pts.material.opacity = 0.5 + Math.random() * 0.5;
    };
  } else if (id === 'rings') {
    const mats = [];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.MeshBasicMaterial({ color: 0x66e0ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      const g = new THREE.TorusGeometry(0.55 + i * 0.08, 0.008, 4, 64);
      disposables.push(m, g); mats.push(m);
      const ring = new THREE.Mesh(g, m); ring.rotation.x = Math.PI / 2; obj.add(ring);
    }
    tick = (t) => {
      obj.children.forEach((ring, i) => {
        const ph = (t * 0.35 + i / 3) % 1;
        ring.position.y = ph * height * 1.05;
        ring.material.opacity = Math.sin(ph * Math.PI) * 0.75;
        ring.rotation.z = t * (i % 2 ? 1 : -1);
      });
    };
  } else if (id === 'aura') {
    const c = document.createElement('canvas'); c.width = 32; c.height = 128;
    const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 128, 0, 0);
    gr.addColorStop(0, 'rgba(120,220,255,0.9)'); gr.addColorStop(0.6, 'rgba(80,160,255,0.25)'); gr.addColorStop(1, 'rgba(80,160,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 128);
    const t2 = new THREE.CanvasTexture(c); disposables.push(t2);
    const m = new THREE.MeshBasicMaterial({ map: t2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const geo = new THREE.CylinderGeometry(0.55, 0.7, height * 1.2, 32, 1, true); disposables.push(m, geo);
    const col = new THREE.Mesh(geo, m); col.position.y = height * 0.6; obj.add(col);
    const N = 50; const pg = new THREE.BufferGeometry(); disposables.push(pg);
    const pp = new Float32Array(N * 3); const sd = Array.from({ length: N }, () => [Math.random(), Math.random() * 6.28]);
    pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    obj.add(new THREE.Points(pg, pointsMat(0xbfefff, 0.05)));
    tick = (t) => {
      m.opacity = 0.55 + Math.sin(t * 3) * 0.25;
      col.scale.set(1 + Math.sin(t * 2) * 0.04, 1, 1 + Math.sin(t * 2) * 0.04);
      sd.forEach(([s0, a], i) => {
        const life = (t * 0.35 + s0) % 1;
        pp[i * 3] = Math.cos(a) * 0.55; pp[i * 3 + 1] = life * height * 1.2; pp[i * 3 + 2] = Math.sin(a) * 0.55;
      });
      pg.attributes.position.needsUpdate = true;
    };
  }
  return { obj, tick, dispose: () => disposables.forEach((d) => d.dispose()) };
}

// Generic, data-driven particle effects: [mode, color, count, size, speed]
function makeFx([mode, col, N, size, speed], height) {
  const obj = new THREE.Group();
  const tex = spriteTex();
  const disposables = [tex];
  if (mode === 'pulse') {
    const rings = [];
    for (let i = 0; i < N; i++) {
      const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      const g = new THREE.RingGeometry(0.95, 1.0, 64); disposables.push(m, g);
      const r = new THREE.Mesh(g, m); r.rotation.x = -Math.PI / 2; r.position.y = 0.01; obj.add(r); rings.push(r);
    }
    return { obj, dispose: () => disposables.forEach((d) => d.dispose()), tick: (t) => rings.forEach((r, i) => { const p = (t * speed + i / N) % 1; r.scale.setScalar(0.2 + p * 1.6); r.material.opacity = (1 - p) * 0.8; }) };
  }
  const geo = new THREE.BufferGeometry(); disposables.push(geo);
  const pos = new Float32Array(N * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rainbow = col === 'rainbow';
  if (rainbow) {
    const c = new Float32Array(N * 3); const tmp = new THREE.Color();
    for (let i = 0; i < N; i++) { tmp.setHSL(Math.random(), 0.9, 0.6); c.set([tmp.r, tmp.g, tmp.b], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  }
  const mat = new THREE.PointsMaterial({ color: rainbow ? 0xffffff : col, vertexColors: rainbow, size, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  disposables.push(mat);
  const pts = new THREE.Points(geo, mat); obj.add(pts);
  const seed = Array.from({ length: N }, () => [Math.random(), Math.random() * Math.PI * 2, Math.random(), Math.random()]);
  let col2 = null;
  if (mode === 'aura') {
    const c = document.createElement('canvas'); c.width = 32; c.height = 128;
    const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 128, 0, 0);
    gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 128);
    const t2 = new THREE.CanvasTexture(c);
    const m = new THREE.MeshBasicMaterial({ map: t2, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const cg = new THREE.CylinderGeometry(0.6, 0.75, height * 1.1, 32, 1, true); disposables.push(t2, m, cg);
    col2 = new THREE.Mesh(cg, m); col2.position.y = height * 0.55; obj.add(col2);
  }
  const tick = (t) => {
    for (let i = 0; i < N; i++) {
      const [a0, ang, b0, c0] = seed[i];
      let x, y, z;
      switch (mode) {
        case 'rise': { const l = (t * speed * (0.6 + c0) + a0) % 1; const r = 0.15 + b0 * 0.45; x = Math.cos(ang + l) * r; z = Math.sin(ang + l) * r; y = l * height * 1.3; break; }
        case 'fall': { const l = 1 - ((t * speed * (0.6 + c0) + a0) % 1); const r = 0.2 + b0 * 0.9; x = Math.cos(ang) * r + Math.sin(t + i) * 0.05; z = Math.sin(ang) * r; y = l * height * 1.4; break; }
        case 'orbit': { const aa = ang + t * speed * (0.5 + c0); const r = 0.5 + b0 * 0.3; x = Math.cos(aa) * r; z = Math.sin(aa) * r; y = 0.1 + a0 * height + Math.sin(t * 1.3 + ang * 3) * 0.1; break; }
        case 'helix': { const l = (t * speed * 0.3 + a0) % 1; const aa = l * Math.PI * 6 + (i % 2) * Math.PI + t * speed; x = Math.cos(aa) * 0.55; z = Math.sin(aa) * 0.55; y = l * height * 1.2; break; }
        case 'swarm': { x = Math.sin(t * speed * (0.7 + c0) + ang) * (0.4 + b0 * 0.5); z = Math.cos(t * speed * (0.6 + b0) + ang * 2) * (0.4 + c0 * 0.4); y = 0.2 + a0 * height + Math.sin(t * speed + i) * 0.15; break; }
        case 'vortex': { const l = (t * speed * 0.25 + a0) % 1; const aa = ang + t * speed * 3; const r = 0.2 + l * 0.8; x = Math.cos(aa) * r; z = Math.sin(aa) * r; y = l * height * 1.3; break; }
        case 'flicker': { const k = Math.floor(t * 14 + a0 * 40); const h = Math.abs(Math.sin(k * 12.9898 + i * 78.233)) % 1; x = Math.cos(h * 40) * 0.32; z = Math.sin(h * 40) * 0.26; y = 0.1 + ((h * 7.13) % 1) * height; break; }
        case 'crown': { const aa = ang + t * speed; x = Math.cos(aa) * 0.3; z = Math.sin(aa) * 0.3; y = height + 0.05 + Math.sin(aa * 3 + t * 2) * 0.03; break; }
        case 'aura': default: { const l = (t * 0.35 + a0) % 1; x = Math.cos(ang) * 0.6; z = Math.sin(ang) * 0.6; y = l * height * 1.1; }
      }
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
    if (mode === 'flicker') mat.opacity = 0.5 + Math.random() * 0.5;
    if (col2) col2.material.opacity = 0.4 + Math.sin(t * 3) * 0.15;
  };
  return { obj, tick, dispose: () => disposables.forEach((d) => d.dispose()) };
}
