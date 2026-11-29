// Pose library + a small two-bone IK solver.
// Poses describe where hands and feet go (character space: ground y = 0,
// facing +z, the character's left is +x) plus body/head rotations. The solver
// bends elbows/knees to reach those targets, so poses stay anatomically sound.
import * as THREE from 'three';

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();
const _e = new THREE.Euler();
const DOWN = new THREE.Vector3(0, -1, 0);

function toParent(rig, upper, rootPoint) {
  const w = rig.root.localToWorld(new THREE.Vector3(...rootPoint));
  return upper.parent.worldToLocal(w);
}
function dirToParent(rig, upper, rootDir) {
  const rq = rig.root.getWorldQuaternion(new THREE.Quaternion());
  const pq = upper.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
  return new THREE.Vector3(...rootDir).normalize().applyQuaternion(rq).applyQuaternion(pq);
}

/**
 * Two-bone IK. `upper` is rotated so `lower` (offset a below it) reaches
 * `target` (b below lower). bend=+1: lower bends toward local +z (elbow),
 * bend=-1: toward local -z (knee). `pole` is where the middle joint points.
 */
function solve(rig, upper, lower, a, b, target, pole, bend) {
  upper.parent.updateMatrixWorld(true);
  const T = toParent(rig, upper, target);
  const P = dirToParent(rig, upper, pole);
  const S = upper.position.clone();
  const D = T.clone().sub(S);
  const d = THREE.MathUtils.clamp(D.length(), Math.abs(a - b) + 0.01, (a + b) * 0.995);
  const dir = D.normalize();
  const cosA = THREE.MathUtils.clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const sinA = Math.sqrt(1 - cosA * cosA);
  let perp = P.clone().sub(dir.clone().multiplyScalar(P.dot(dir)));
  if (perp.lengthSq() < 1e-6) perp.set(0, 0, bend);
  perp.normalize();
  const E = S.clone().add(dir.clone().multiplyScalar(a * cosA)).add(perp.multiplyScalar(a * sinA));
  const Tc = S.clone().add(dir.clone().multiplyScalar(d));
  const u = E.clone().sub(S).normalize();
  _q.setFromUnitVectors(DOWN, u);
  const cur = new THREE.Vector3(0, 0, bend).applyQuaternion(_q);
  const toT = Tc.clone().sub(E);
  const w = toT.clone().sub(u.clone().multiplyScalar(toT.dot(u))).normalize();
  const ang = Math.atan2(cur.clone().cross(w).dot(u), cur.dot(w));
  _q2.setFromAxisAngle(u, ang);
  upper.quaternion.copy(_q2.multiply(_q));
  const v = toT.normalize();
  const beta = Math.acos(THREE.MathUtils.clamp(u.dot(v), -1, 1));
  lower.rotation.set(bend > 0 ? -beta : beta, 0, 0);
  upper.updateMatrixWorld(true);
}

/** Orient `obj` in character space (Euler x,y,z) regardless of its parents. */
function orientInRoot(rig, obj, x, y, z) {
  obj.parent.updateMatrixWorld(true);
  const rq = rig.root.getWorldQuaternion(new THREE.Quaternion());
  const pq = obj.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
  _q3.setFromEuler(_e.set(x, y, z));
  obj.quaternion.copy(pq.multiply(rq).multiply(_q3));
}

// ---------------------------------------------------------------- grips
function gripSpartan(rig, side, grip) {
  const s = side === 'L' ? 1 : -1;
  const F = rig.fingers[side];
  const curl = { fist: [1.45, 1.5], relaxed: [0.3, 0.6], open: [0.05, 0.08], point: [1.45, 1.5] }[grip] || [0.3, 0.6];
  F.forEach(({ f, f2 }, i) => {
    let c = curl;
    if (grip === 'point' && i === 0) c = [0.02, 0.02];
    f.rotation.z = -s * c[0]; f2.rotation.z = -s * c[1];
  });
  const t = rig.thumbs[side];
  if (grip === 'fist' || grip === 'point') t.rotation.set(0.9, 0, -s * 0.9);
  else if (grip === 'open') t.rotation.set(0.3, 0, -s * 0.15);
  else t.rotation.set(0.55, 0, -s * 0.35);
}

function gripElite(rig, side, grip) {
  const s = side === 'L' ? 1 : -1;
  const curl = { spread: [0.3, 0.45], curl: [1.3, 1.4], relaxed: [0.6, 0.7] }[grip] || [0.3, 0.45];
  rig.fingers[side].forEach(({ f, f2 }, i) => {
    f.rotation.set((i - 1) * (grip === 'spread' ? 0.35 : 0.15), 0, -s * curl[0]);
    f2.rotation.z = -s * curl[1];
  });
}

// ---------------------------------------------------------------- apply
const SP = { arm: [0.29, 0.262], leg: [0.43, 0.43], rest: { L: [0, 0, 0.1], R: [0, 0, -0.1] } };
const EL = { arm: [0.37, 0.35], leg: [0.46, 0.42], meta: 0.3, rest: { L: [-0.15, 0, 0.2], R: [-0.15, 0, -0.2] } };

export function applyPose(rig, species, pose) {
  const el = species === 'elite';
  const dims = el ? EL : SP;
  const P = { ...(el ? ELITE_DEFAULT : SPARTAN_DEFAULT), ...pose };
  rig.pelvis.position.y = P.py;
  rig.pelvis.rotation.set(...P.pelvis);
  rig.torso.rotation.set(...P.torso);
  rig.neck.rotation.set(...P.neck);
  rig.head.rotation.set(...P.head);
  if (rig.jaw) rig.jaw.rotation.x = P.jaw;
  rig.root.updateMatrixWorld(true);

  // legs
  for (const side of ['L', 'R']) {
    const s = side === 'L' ? 1 : -1;
    const ft = P['foot' + side];          // [x, y, z, yaw, pitch]
    const yaw = ft[3] || 0, pitch = ft[4] || 0;
    const hip = rig['hipJ' + side], knee = rig['kneeJ' + side], ankle = rig['ankleJ' + side];
    const pole = P['kneePole' + side] || [s * 0.15, 0, 1];
    if (!el) {
      solve(rig, hip, knee, dims.leg[0], dims.leg[1], ft.slice(0, 3), pole, -1);
      orientInRoot(rig, ankle, pitch, yaw, 0);
    } else {
      // digitigrade: place the ankle up and behind the foot, then IK hip→knee→ankle
      const back = 0.13, up = Math.sqrt(dims.meta * dims.meta - back * back);
      const ankT = [ft[0] - Math.sin(yaw) * back, ft[1] + up, ft[2] - Math.cos(yaw) * back];
      solve(rig, hip, knee, dims.leg[0], dims.leg[1], ankT, pole, -1);
      knee.updateMatrixWorld(true);
      const aw = ankle.getWorldPosition(new THREE.Vector3());
      const fw = rig.root.localToWorld(new THREE.Vector3(ft[0], ft[1], ft[2]));
      const dirW = fw.sub(aw).normalize();
      const pq = knee.getWorldQuaternion(new THREE.Quaternion()).invert();
      _q.setFromUnitVectors(DOWN, dirW);
      ankle.quaternion.copy(pq.multiply(_q));
      orientInRoot(rig, rig['foot' + side], pitch, yaw, 0);
    }
  }

  // arms
  for (const side of ['L', 'R']) {
    const s = side === 'L' ? 1 : -1;
    const sh = rig['arm' + side], elbow = rig['elbow' + side];
    const pole = P['elbowPole' + side] || [s * 0.45, -0.1, -1];
    solve(rig, sh, elbow, dims.arm[0], dims.arm[1], P['hand' + side], pole, 1);
    const hr = P['handRot' + side] || (el ? [0.2, 0, 0] : [0.06, 0, 0]);
    rig['hand' + side].rotation.set(hr[0], hr[1] * s, hr[2] * s);
    // pauldrons follow the arm only partway so they stay on the shoulder
    const rest = _q3.setFromEuler(_e.set(...dims.rest[side]));
    const follow = sh.quaternion.clone().invert().multiply(rest);
    const pad = rig['shoulder' + side];
    pad.quaternion.identity().slerp(follow, 0.6);
    if (el) pad.rotateZ(-s * 0.1);
    (el ? gripElite : gripSpartan)(rig, side, P['grip' + side] || (el ? 'spread' : 'relaxed'));
  }
  rig._base = null;
}

// ---------------------------------------------------------------- pose library
const SPARTAN_DEFAULT = {
  py: 0.97, pelvis: [0, 0, 0], torso: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0],
  footL: [0.12, 0.09, 0.03, 0.12], footR: [-0.12, 0.09, 0.0, -0.12],
  handL: [0.28, 0.88, 0.04], handR: [-0.28, 0.88, 0.04],
};

export const SPARTAN_POSES = [
  { id: 'combat', name: 'Combat Stance', desc: 'Planted feet, lead fist up, ready for anything.',
    py: 0.9, pelvis: [0.02, 0.32, -0.03], torso: [0.1, -0.42, 0.05], head: [0.08, 0.05, 0.03],
    footL: [0.16, 0.09, 0.3, 0.3], footR: [-0.2, 0.09, -0.26, -0.3],
    handL: [0.1, 1.34, 0.36], gripL: 'fist', elbowPoleL: [1, -0.6, -0.4], handRotL: [0.2, 0, -0.3],
    handR: [-0.3, 0.98, 0.08], gripR: 'fist' },
  { id: 'attention', name: 'Attention', desc: 'Heels together, arms locked, eyes front.',
    py: 0.975, footL: [0.08, 0.09, 0.02, 0.25], footR: [-0.08, 0.09, 0.02, -0.25],
    handL: [0.255, 0.9, 0.0], handR: [-0.255, 0.9, 0.0], gripL: 'fist', gripR: 'fist' },
  { id: 'salute', name: 'Salute', desc: 'Formal salute to a commanding officer.',
    py: 0.975, torso: [-0.03, 0, 0], head: [-0.05, 0, 0],
    footL: [0.08, 0.09, 0.02, 0.25], footR: [-0.08, 0.09, 0.02, -0.25],
    handL: [0.255, 0.9, 0.0], gripL: 'fist',
    handR: [-0.1, 1.74, 0.16], gripR: 'open', elbowPoleR: [-1, -0.1, 0.2], handRotR: [0.0, -1.2, -0.3] },
  { id: 'ease', name: 'At Ease', desc: 'Feet apart, hands clasped behind the back.',
    py: 0.95, head: [-0.04, 0, 0], footL: [0.2, 0.09, 0.0, 0.2], footR: [-0.2, 0.09, 0.0, -0.2],
    handL: [0.05, 0.98, -0.2], handR: [-0.05, 0.99, -0.21], elbowPoleL: [1, 0, -0.1], elbowPoleR: [-1, 0, -0.1], gripL: 'relaxed', gripR: 'fist' },
  { id: 'relaxed', name: 'Relaxed', desc: 'Weight on one leg, loose and confident.',
    py: 0.95, pelvis: [0, 0.15, 0.06], torso: [0, -0.1, -0.08], head: [0.05, 0.25, 0.05],
    footL: [0.15, 0.09, 0.12, 0.45], footR: [-0.09, 0.09, -0.04, -0.15],
    handL: [0.29, 0.9, 0.1], handR: [-0.24, 0.92, 0.06] },
  { id: 'crossed', name: 'Arms Crossed', desc: 'Unimpressed. Waiting on you.',
    py: 0.96, torso: [-0.04, 0, 0], head: [0.05, -0.1, 0],
    footL: [0.16, 0.09, 0.03, 0.2], footR: [-0.16, 0.09, 0.0, -0.2],
    handL: [-0.17, 1.27, 0.16], handR: [0.17, 1.31, 0.2], gripL: 'open', gripR: 'fist',
    elbowPoleL: [1, -1, 0.3], elbowPoleR: [-1, -1, 0.5], handRotL: [0, 0, 1.2], handRotR: [0, 0, 1.2] },
  { id: 'hips', name: 'Hands on Hips', desc: 'The classic hero stance.',
    py: 0.95, torso: [-0.05, 0, 0], head: [-0.08, 0, 0],
    footL: [0.2, 0.09, 0.02, 0.25], footR: [-0.2, 0.09, 0.02, -0.25],
    handL: [0.21, 1.06, 0.03], handR: [-0.21, 1.06, 0.03], gripL: 'fist', gripR: 'fist',
    elbowPoleL: [1, 0, -0.2], elbowPoleR: [-1, 0, -0.2] },
  { id: 'victory', name: 'Victory', desc: 'Fist to the sky. Mission accomplished.',
    py: 0.94, torso: [-0.1, 0.1, 0.06], head: [-0.3, 0.1, 0],
    footL: [0.2, 0.09, 0.06, 0.3], footR: [-0.18, 0.09, -0.04, -0.3],
    handR: [-0.22, 2.08, 0.06], gripR: 'fist', elbowPoleR: [-1, 0, 0.2],
    handL: [0.33, 0.98, 0.12], gripL: 'fist' },
  { id: 'flex', name: 'Flex', desc: 'Double biceps. Peak augmentation.',
    py: 0.93, torso: [-0.05, 0, 0], head: [-0.05, 0, 0],
    footL: [0.24, 0.09, 0.0, 0.3], footR: [-0.24, 0.09, 0.0, -0.3],
    handL: [0.34, 1.72, 0.08], handR: [-0.34, 1.72, 0.08], gripL: 'fist', gripR: 'fist',
    elbowPoleL: [1, -1, -0.1], elbowPoleR: [-1, -1, -0.1] },
  { id: 'point', name: 'Point', desc: 'Target spotted. Move out.',
    py: 0.94, pelvis: [0, -0.15, 0], torso: [0.02, -0.15, 0], head: [0.02, -0.25, 0],
    footL: [0.18, 0.09, 0.1, 0.1], footR: [-0.16, 0.09, -0.08, -0.4],
    handR: [-0.66, 1.56, 0.3], gripR: 'point', elbowPoleR: [-0.3, -1, 0],
    handL: [0.21, 1.06, 0.03], gripL: 'fist', elbowPoleL: [1, 0, -0.2] },
  { id: 'wave', name: 'Wave', desc: 'A friendly greeting from the front line.',
    py: 0.96, pelvis: [0, 0.1, 0.04], head: [0, 0.15, -0.08],
    footL: [0.14, 0.09, 0.05, 0.3], footR: [-0.12, 0.09, -0.02, -0.2],
    handR: [-0.42, 1.78, 0.16], gripR: 'open', elbowPoleR: [-1, -0.6, 0], handRotR: [0, -1.4, 0.1],
    handL: [0.28, 0.9, 0.06] },
  { id: 'think', name: 'Deep Thought', desc: 'Calculating the odds.',
    py: 0.95, torso: [0.06, 0, 0], head: [0.2, 0, 0.12],
    footL: [0.14, 0.09, 0.04, 0.25], footR: [-0.14, 0.09, 0.0, -0.25],
    handL: [-0.02, 1.16, 0.2], gripL: 'open', elbowPoleL: [1, -0.5, -0.2], handRotL: [0, 0, 1.3],
    handR: [-0.03, 1.6, 0.21], gripR: 'fist', elbowPoleR: [-0.6, -1, 0.2] },
  { id: 'crouch', name: 'Crouch Ready', desc: 'Low and coiled, waiting to spring.',
    py: 0.66, pelvis: [0.15, 0.1, 0], torso: [0.3, -0.1, 0], head: [-0.35, 0, 0],
    footL: [0.24, 0.09, 0.18, 0.35], footR: [-0.24, 0.09, -0.12, -0.35],
    kneePoleL: [0.6, 0, 1], kneePoleR: [-0.6, 0, 1],
    handL: [0.2, 1.06, 0.42], handR: [-0.14, 1.0, 0.35], gripL: 'fist', gripR: 'fist' },
  { id: 'kneel', name: 'Hero Kneel', desc: 'One knee down, fist planted. Just landed.',
    py: 0.55, pelvis: [0.1, 0.1, 0], torso: [0.38, -0.1, 0], head: [-0.4, 0, 0],
    footL: [0.17, 0.09, 0.34, 0.15], footR: [-0.15, 0.13, -0.44, -0.1, 0.7],
    kneePoleR: [0, -1, 0.6],
    handR: [-0.24, 0.11, 0.3], gripR: 'fist', elbowPoleR: [-1, 0, -0.3],
    handL: [0.2, 0.62, 0.46], gripL: 'relaxed' },
  { id: 'sprint', name: 'Sprint', desc: 'Full speed, mid-stride.',
    py: 0.92, pelvis: [0.12, 0, 0], torso: [0.28, 0.12, 0], head: [-0.3, -0.05, 0],
    footL: [0.1, 0.42, 0.32, 0, -0.3], footR: [-0.1, 0.12, -0.42, 0, 0.6],
    kneePoleL: [0, -0.3, 1],
    handR: [-0.16, 1.32, 0.38], gripR: 'fist', elbowPoleR: [-0.4, -1, 0],
    handL: [0.24, 1.0, -0.34], gripL: 'fist', elbowPoleL: [0.4, 0, -1] },
  { id: 'lunge', name: 'Lunge Strike', desc: 'All weight behind one punch.',
    py: 0.72, pelvis: [0.1, -0.25, 0], torso: [0.15, 0.15, 0], head: [-0.15, 0.1, 0],
    footL: [0.16, 0.09, 0.5, 0.1], footR: [-0.2, 0.09, -0.46, -0.6],
    handL: [0.05, 1.3, 0.85], gripL: 'fist',
    handR: [-0.22, 1.08, -0.06], gripR: 'fist', elbowPoleR: [-0.5, 0, -1] },
  { id: 'aim', name: 'Marksman', desc: 'Shouldering an invisible rifle.',
    py: 0.93, pelvis: [0, -0.35, 0], torso: [0.08, 0.25, 0], head: [0.12, 0.1, 0.2],
    footL: [0.14, 0.09, 0.2, -0.1], footR: [-0.16, 0.09, -0.14, -0.7],
    handR: [-0.1, 1.42, 0.22], gripR: 'fist', elbowPoleR: [-1, -0.3, -0.2],
    handL: [0.04, 1.36, 0.55], gripL: 'relaxed', elbowPoleL: [0.5, -1, 0] },
  { id: 'guard', name: 'Guard Up', desc: 'Forearms raised, braced for impact.',
    py: 0.88, torso: [0.12, 0, 0], head: [0.15, 0, 0],
    footL: [0.18, 0.09, 0.14, 0.2], footR: [-0.18, 0.09, -0.12, -0.3],
    handL: [0.1, 1.62, 0.34], handR: [-0.1, 1.55, 0.3], gripL: 'fist', gripR: 'fist',
    elbowPoleL: [0.6, -1, 0.3], elbowPoleR: [-0.6, -1, 0.3], handRotL: [0, 0, -0.4], handRotR: [0, 0, -0.4] },
  { id: 'look', name: 'Scout', desc: 'Shielding the visor, scanning the horizon.',
    py: 0.94, pelvis: [0, 0.2, 0], torso: [0.05, -0.25, 0], head: [-0.05, -0.2, 0],
    footL: [0.2, 0.09, 0.12, 0.4], footR: [-0.12, 0.09, -0.08, -0.1],
    handR: [-0.05, 1.82, 0.22], gripR: 'open', elbowPoleR: [-1, -0.3, 0.3], handRotR: [0.3, -1.4, 0],
    handL: [0.21, 1.06, 0.03], gripL: 'fist', elbowPoleL: [1, 0, -0.2] },
  { id: 'stretch', name: 'Stretch', desc: 'Loosening up before deployment.',
    py: 0.95, torso: [-0.06, 0, 0.12], head: [-0.1, 0, 0.1],
    footL: [0.22, 0.09, 0.0, 0.3], footR: [-0.22, 0.09, 0.0, -0.3],
    handL: [-0.02, 2.08, 0.02], handR: [0.02, 2.08, -0.02], gripL: 'open', gripR: 'open',
    elbowPoleL: [1, 0, 0], elbowPoleR: [-1, 0, 0] },
];

const ELITE_DEFAULT = {
  py: 1.12, pelvis: [0, 0, 0], torso: [0.2, 0, 0], neck: [0.45, 0, 0], head: [-0.65, 0, 0], jaw: 0.08,
  footL: [0.17, 0.05, 0.05, 0.15], footR: [-0.17, 0.05, 0.05, -0.15],
  handL: [0.45, 1.05, 0.15], handR: [-0.45, 1.05, 0.15],
};

export const ELITE_POSES = [
  { id: 'crouch', name: 'Battle Crouch', desc: 'Deep predatory stance, claws spread wide.',
    py: 1.0, pelvis: [0.05, -0.12, 0.03], torso: [0.42, 0.12, -0.03], neck: [0.15, -0.05, 0], head: [-0.5, 0.05, 0.08], jaw: 0.26,
    footL: [0.24, 0.05, -0.28, 0.4], footR: [-0.2, 0.05, 0.32, -0.15],
    handL: [0.8, 1.25, 0.35], handR: [-0.72, 1.32, 0.48] },
  { id: 'tall', name: 'Stand Tall', desc: 'Upright and proud. A warrior of rank.',
    py: 1.14, torso: [0.12, 0, 0], neck: [0.45, 0, 0], head: [-0.58, 0, 0], jaw: 0.02,
    handL: [0.44, 1.0, 0.12], handR: [-0.44, 1.0, 0.12], gripL: 'relaxed', gripR: 'relaxed' },
  { id: 'roar', name: 'Roar', desc: 'Arms flung up, jaws wide. A challenge to all.',
    py: 1.08, torso: [-0.12, 0, 0], neck: [0.05, 0, 0], head: [-0.15, 0, 0], jaw: 0.55,
    footL: [0.24, 0.05, 0.02, 0.35], footR: [-0.24, 0.05, 0.02, -0.35],
    handL: [0.78, 2.15, 0.12], handR: [-0.78, 2.15, 0.12], elbowPoleL: [1, -1, -0.5], elbowPoleR: [-1, -1, -0.5] },
  { id: 'stalk', name: 'Stalk', desc: 'Creeping low toward the prey.',
    py: 0.9, pelvis: [0.15, 0.1, 0], torso: [0.6, -0.05, 0], neck: [0.0, 0, 0], head: [-0.5, 0.15, 0], jaw: 0.12,
    footL: [0.16, 0.05, 0.36, 0.1], footR: [-0.17, 0.05, -0.3, -0.2],
    handL: [0.32, 0.85, 0.78], handR: [-0.42, 0.95, -0.05], gripL: 'spread', gripR: 'relaxed' },
  { id: 'crossed', name: 'Arms Crossed', desc: 'Contempt for lesser warriors.',
    py: 1.13, torso: [0.1, 0, 0], neck: [0.4, 0, 0], head: [-0.48, -0.15, 0], jaw: 0.0,
    handL: [-0.2, 1.55, 0.36], handR: [0.2, 1.6, 0.4], gripL: 'curl', gripR: 'curl',
    elbowPoleL: [1, -1, 0.2], elbowPoleR: [-1, -1, 0.4] },
  { id: 'pounce', name: 'Pounce', desc: 'Lunging forward, claws first.',
    py: 0.88, pelvis: [0.3, 0, 0], torso: [0.45, 0, 0], neck: [0.0, 0, 0], head: [-0.4, 0, 0], jaw: 0.42,
    footL: [0.26, 0.05, -0.05, 0.3], footR: [-0.22, 0.05, -0.32, -0.3],
    handL: [0.3, 1.25, 0.95], handR: [-0.28, 1.15, 0.9], elbowPoleL: [1, -0.5, 0], elbowPoleR: [-1, -0.5, 0] },
  { id: 'kneel', name: 'Kneel', desc: 'One knee down, fist planted in the dirt.',
    py: 0.68, pelvis: [0.1, 0.1, 0], torso: [0.35, -0.1, 0], neck: [0.2, 0, 0], head: [-0.6, 0, 0], jaw: 0.0,
    footL: [0.2, 0.05, 0.42, 0.15], footR: [-0.18, 0.05, -0.5, -0.1],
    kneePoleR: [0, -1, 0.8],
    handR: [-0.38, 0.14, 0.45], gripR: 'curl', handL: [0.3, 0.8, 0.55], gripL: 'relaxed' },
  { id: 'claws', name: 'Claws Raised', desc: 'Talons up at eye level, ready to rend.',
    py: 1.0, torso: [0.3, 0, 0], neck: [0.25, 0, 0], head: [-0.5, 0, 0], jaw: 0.35,
    footL: [0.26, 0.05, 0.12, 0.35], footR: [-0.24, 0.05, -0.15, -0.35],
    handL: [0.42, 1.88, 0.55], handR: [-0.42, 1.88, 0.55], elbowPoleL: [1, -1, 0], elbowPoleR: [-1, -1, 0], handRotL: [-0.4, 0, 0], handRotR: [-0.4, 0, 0] },
  { id: 'howl', name: 'Victory Howl', desc: 'One fist high. Glory to the clan.',
    py: 1.1, torso: [-0.08, 0.1, 0.05], neck: [0.05, 0, 0], head: [-0.05, 0.1, 0], jaw: 0.55,
    footL: [0.22, 0.05, 0.05, 0.3], footR: [-0.2, 0.05, -0.02, -0.3],
    handR: [-0.32, 2.5, 0.12], gripR: 'curl', elbowPoleR: [-1, 0, 0],
    handL: [0.48, 1.05, 0.15], gripL: 'relaxed' },
  { id: 'charge', name: 'Charge', desc: 'Sprinting into battle, arms swept back.',
    py: 1.02, pelvis: [0.2, 0, 0], torso: [0.6, 0, 0], neck: [0.0, 0, 0], head: [-0.6, 0, 0], jaw: 0.3,
    footL: [0.14, 0.38, 0.42, 0, -0.4], footR: [-0.14, 0.05, -0.45, 0, 0.3],
    handL: [0.45, 1.25, -0.5], handR: [-0.45, 1.25, -0.5], elbowPoleL: [1, -0.3, 0.3], elbowPoleR: [-1, -0.3, 0.3] },
  { id: 'guard', name: 'Guard', desc: 'Forearm raised to block, claw ready to strike.',
    py: 1.0, pelvis: [0, 0.25, 0], torso: [0.35, -0.2, 0], neck: [0.2, 0, 0], head: [-0.5, -0.05, 0], jaw: 0.15,
    footL: [0.2, 0.05, 0.25, 0.35], footR: [-0.22, 0.05, -0.2, -0.2],
    handL: [0.05, 1.92, 0.55], elbowPoleL: [1, -1, 0.3], gripL: 'curl', handRotL: [0, 0, -0.6],
    handR: [-0.45, 1.15, 0.45] },
  { id: 'lurk', name: 'Lurk', desc: 'Hunched and still. Something is watching.',
    py: 1.0, torso: [0.7, 0, 0], neck: [-0.1, 0, 0], head: [-0.5, 0.25, 0.1], jaw: 0.05,
    footL: [0.2, 0.05, 0.0, 0.25], footR: [-0.2, 0.05, -0.05, -0.25],
    handL: [0.28, 0.78, 0.5], handR: [-0.3, 0.8, 0.48], gripL: 'relaxed', gripR: 'relaxed' },
  { id: 'taunt', name: 'Taunt', desc: 'Beckoning the enemy closer.',
    py: 1.1, pelvis: [0, -0.2, 0], torso: [0.15, 0.2, 0.05], neck: [0.35, 0, 0], head: [-0.45, 0.3, 0.2], jaw: 0.2,
    footL: [0.2, 0.05, 0.1, 0.3], footR: [-0.16, 0.05, -0.08, -0.3],
    handR: [-0.28, 1.42, 0.7], gripR: 'relaxed', handRotR: [-1.2, 0, 0], elbowPoleR: [-1, -1, 0],
    handL: [0.42, 1.22, 0.02], gripL: 'curl', elbowPoleL: [1, 0, -0.3] },
  { id: 'duel', name: 'Duelist', desc: 'Side-on stance, one claw forward.',
    py: 1.02, pelvis: [0, 0.75, 0], torso: [0.25, -0.5, 0], neck: [0.3, 0, 0], head: [-0.55, -0.2, 0], jaw: 0.12,
    footL: [0.08, 0.05, 0.38, 0.6], footR: [-0.1, 0.05, -0.3, 0.9],
    handL: [0.25, 1.55, 0.7], handR: [-0.4, 1.75, -0.25], elbowPoleR: [-1, -0.5, -0.5] },
  { id: 'scan', name: 'Scent the Air', desc: 'Head raised, tasting the wind.',
    py: 1.12, torso: [0.1, 0, 0], neck: [0.2, 0.2, 0], head: [-0.45, 0.3, 0], jaw: 0.18,
    handL: [0.4, 1.12, 0.3], handR: [-0.46, 1.0, 0.1], gripL: 'relaxed', gripR: 'relaxed' },
];
