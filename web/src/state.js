// Persistent player profile: credits, unlocks and saved characters.
import { SPECIES, ownKey, findItem, EMBLEM_FG, EMBLEM_BG } from './catalog.js';

const KEY = 'armory.profile.v1';
const START_CREDITS = 500;
export const SAVE_BASE_REWARD = 300;
export const SAVE_PREMIUM_BONUS = 50;
export const MAX_SAVES = 30;

const store = {
  load(k) {
    try { if (window.ArmoryNative) return window.ArmoryNative.load(k); } catch (e) { /* fall through */ }
    try { return localStorage.getItem(k); } catch (e) { return null; }
  },
  save(k, v) {
    try { if (window.ArmoryNative) { window.ArmoryNative.save(k, v); return; } } catch (e) { /* fall through */ }
    try { localStorage.setItem(k, v); } catch (e) { /* ignore */ }
  },
};

function fresh() {
  return {
    credits: START_CREDITS,
    lifetime: 0,
    owned: {},            // ownKey -> [itemIds]
    saves: [],            // {id, name, species, config, created, thumb}
    savedHashes: [],      // every unique config that has ever earned credits
    settings: { sound: true, music: true, quality: 'balanced' },
    last: { species: 'spartan', spartan: null, elite: null },
  };
}

export const profile = (() => {
  let p;
  try { p = JSON.parse(store.load(KEY) || 'null'); } catch (e) { p = null; }
  const base = fresh();
  if (!p || typeof p !== 'object') return base;
  return { ...base, ...p, settings: { ...base.settings, ...(p.settings || {}) }, last: { ...base.last, ...(p.last || {}) } };
})();

let saveTimer = null;
export function persist(now = false) {
  clearTimeout(saveTimer);
  const write = () => store.save(KEY, JSON.stringify(profile));
  if (now) write(); else saveTimer = setTimeout(write, 250);
}

export function isOwned(species, slot, item) {
  if (!item || !item.price) return true;
  const list = profile.owned[ownKey(species, slot)] || [];
  return list.includes(item.id);
}

export function emblemOwned(species, kind, id) {
  const list = kind === 'fg' ? EMBLEM_FG : EMBLEM_BG;
  const item = list.find((i) => i.id === id);
  if (!item || !item.price) return true;
  return (profile.owned[`emblem.${kind}`] || []).includes(id);
}

export function buy(key, id, price) {
  if (profile.credits < price) return false;
  profile.credits -= price;
  (profile.owned[key] = profile.owned[key] || []).push(id);
  persist(true);
  return true;
}

export function defaultsFor(species) {
  return { ...SPECIES[species].defaults };
}

/** Items in a config that are not yet purchased. */
export function unownedIn(species, cfg) {
  const out = [];
  for (const slot of SPECIES[species].slots) {
    if (slot.items) {
      const item = findItem(slot.items, cfg[slot.key]);
      if (!isOwned(species, slot, item)) out.push(item.name);
    }
  }
  if (!emblemOwned(species, 'fg', cfg.emblemFg)) out.push('Emblem');
  else if (!emblemOwned(species, 'bg', cfg.emblemBg)) out.push('Emblem background');
  return out;
}

export function premiumCount(species, cfg) {
  let n = 0;
  for (const slot of SPECIES[species].slots) {
    if (slot.items && findItem(slot.items, cfg[slot.key]).price > 0) n++;
  }
  return n;
}

export function configHash(species, cfg) {
  const keys = Object.keys(cfg).filter((k) => k !== 'pose').sort();
  return species + '|' + keys.map((k) => `${k}=${cfg[k]}`).join(';');
}

/**
 * Save (or overwrite) a character. Credits are paid once for every unique
 * configuration ever saved, so re-saving an unchanged loadout pays nothing.
 */
export function saveCharacter({ species, cfg, name, thumb, overwriteId }) {
  const hash = configHash(species, cfg);
  let reward = 0;
  if (!profile.savedHashes.includes(hash)) {
    reward = SAVE_BASE_REWARD + SAVE_PREMIUM_BONUS * premiumCount(species, cfg);
    profile.savedHashes.push(hash);
    profile.credits += reward;
    profile.lifetime += reward;
  }
  const entry = { id: overwriteId || ('c' + Date.now().toString(36)), name, species, config: { ...cfg }, created: Date.now(), thumb };
  const idx = overwriteId ? profile.saves.findIndex((s) => s.id === overwriteId) : -1;
  if (idx >= 0) profile.saves.splice(idx, 1);
  profile.saves.unshift(entry);
  persist(true);
  return { reward, entry };
}

export function deleteSave(id) {
  profile.saves = profile.saves.filter((s) => s.id !== id);
  persist(true);
}
