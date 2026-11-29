// Loads the Blender-made armor models (embedded GLB) and hands out copies whose
// materials are swapped for the app's shared, recolorable materials.
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import DATA from './models.gen.js';

const scenes = {};

export async function loadModels() {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  await Promise.all(Object.entries(DATA).map(([id, bytes]) => new Promise((res) => {
    const buf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    loader.parse(buf, '', (g) => { scenes[id] = g.scene; res(); }, () => res());
  })));
}

export function hasModel(id) { return !!scenes[id]; }

/** Add a copy of model `id` to `parent`, with materials mapped by name onto M. */
export function addModel(parent, id, M) {
  const src = scenes[id];
  if (!src) return null;
  const copy = src.clone(true);
  copy.traverse((o) => {
    if (!o.isMesh) return;
    const name = (o.material && o.material.name || 'primary').replace(/\.\d+$/, '');
    const base = M[name] || M.primary;
    o.material = o.geometry.attributes.color ? vcMaterial(M, name, base) : base;
  });
  parent.add(copy);
  return copy;
}

// Vertex-colour twins of the shared materials: they multiply in the baked
// ambient occlusion and are kept in sync with the originals by syncModelMaterials.
function vcMaterial(M, name, base) {
  M._vc = M._vc || {};
  if (!M._vc[name]) {
    const m = base.clone();
    m.vertexColors = true;
    M._vc[name] = { src: base, m };
  }
  return M._vc[name].m;
}

export function syncModelMaterials(M) {
  if (!M._vc) return;
  for (const { src, m } of Object.values(M._vc)) {
    const changed = m.map !== src.map || m.roughnessMap !== src.roughnessMap || m.emissiveMap !== src.emissiveMap;
    m.color.copy(src.color);
    m.metalness = src.metalness; m.roughness = src.roughness;
    m.map = src.map; m.roughnessMap = src.roughnessMap;
    if (m.emissive && src.emissive) m.emissive.copy(src.emissive);
    m.emissiveMap = src.emissiveMap; m.emissiveIntensity = src.emissiveIntensity;
    m.envMapIntensity = src.envMapIntensity;
    if (changed) m.needsUpdate = true;
  }
}
