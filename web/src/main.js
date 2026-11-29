// App controller: menus, shop flow, saving, loadouts.
import { Stage } from './scene.js';
import { loadModels } from './models.js';
import { SPECIES, PALETTE, EMBLEM_FG, EMBLEM_BG, ownKey, findItem, color, rankFor } from './catalog.js';
import { profile, persist, isOwned, emblemOwned, buy, defaultsFor, unownedIn, saveCharacter, deleteSave,
  configHash, premiumCount, SAVE_BASE_REWARD, SAVE_PREMIUM_BONUS, MAX_SAVES } from './state.js';
import { emblemCanvas } from './emblem.js';
import { initAudio, sfx, setMusic, setSfx, resumeAudio, suspendAudio } from './audio.js';

const $ = (id) => document.getElementById(id);
const LOCK = '<svg viewBox="0 0 10 10"><path d="M2 4.5V3a3 3 0 0 1 6 0v1.5h.6V10H1.4V4.5zM3.3 4.5h3.4V3a1.7 1.7 0 0 0-3.4 0z"/></svg>';
const fmt = (n) => n.toLocaleString('en-US');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let stage;
let species = profile.last.species || 'spartan';
let cfg;                 // what is shown on the model (may include previewed, unowned items)
let owned;               // last fully owned config, used to revert previews
let loadedSave = null;   // id of the save this character came from
let activeSlot = null;
let emblemTab = 'fg';
let selectedRow = null;  // { kind, id } currently highlighted

// ---------------------------------------------------------------- boot
function bootProgress(p) { $('boot').querySelector('.boot-bar i').style.width = `${Math.round(p * 100)}%`; }

async function boot() {
  bootProgress(0.15);
  await new Promise((r) => setTimeout(r, 60));
  try { await document.fonts.load('600 14px Rajdhani'); await document.fonts.load('700 14px Oxanium'); } catch (e) { /* ignore */ }
  bootProgress(0.3);
  await loadModels();
  bootProgress(0.45);
  stage = new Stage($('stage'), profile.settings.quality);
  window.__stage = stage; window.__SPECIES = SPECIES; window.__EXTRA = { EMBLEM_FG, EMBLEM_BG };
  bootProgress(0.7);
  loadSpecies(species, profile.last[species]);
  bootProgress(1);
  setTimeout(() => {
    $('boot').style.opacity = 0;
    setTimeout(() => { $('boot').classList.add('hidden'); $('title').classList.remove('hidden'); }, 450);
  }, 350);
  stage.focus('full');
  stage.setPan(0);
}

$('title').addEventListener('click', () => {
  initAudio(profile.settings); resumeAudio(); sfx.start();
  $('title').classList.add('hidden');
  $('ui').classList.remove('hidden');
  renderTop(); renderCats();
  layoutPan();
  setTimeout(() => { $('dragHint').style.opacity = 0; }, 5000);
});

// ---------------------------------------------------------------- species / config
function sanitize(sp, c) {
  const d = defaultsFor(sp);
  const out = { ...d, ...(c || {}) };
  for (const k of Object.keys(out)) if (!(k in d)) delete out[k];
  return out;
}

function loadSpecies(sp, c, saveId = null) {
  species = sp;
  cfg = sanitize(sp, c);
  // anything not owned (e.g. from a reset) falls back to defaults
  const d = defaultsFor(sp);
  for (const slot of SPECIES[sp].slots) {
    if (slot.items && !isOwned(sp, slot, findItem(slot.items, cfg[slot.key]))) cfg[slot.key] = d[slot.key];
  }
  if (!emblemOwned(sp, 'fg', cfg.emblemFg)) cfg.emblemFg = d.emblemFg;
  if (!emblemOwned(sp, 'bg', cfg.emblemBg)) cfg.emblemBg = d.emblemBg;
  owned = { ...cfg };
  loadedSave = saveId;
  stage.setCharacter(sp, cfg);
  rememberLast();
}

function rememberLast() {
  profile.last.species = species;
  profile.last[species] = { ...owned };
  persist();
}

function setValue(key, value, changedKey) {
  cfg[key] = value;
  stage.update(cfg, changedKey || key);
}

/** Revert any previewed-but-unowned items when leaving a slot. */
function revertPreviews() {
  let changed = false;
  for (const slot of SPECIES[species].slots) {
    if (slot.items && !isOwned(species, slot, findItem(slot.items, cfg[slot.key]))) {
      cfg[slot.key] = owned[slot.key]; stage.update(cfg, slot.key); changed = true;
    }
  }
  if (!emblemOwned(species, 'fg', cfg.emblemFg)) { cfg.emblemFg = owned.emblemFg; changed = true; }
  if (!emblemOwned(species, 'bg', cfg.emblemBg)) { cfg.emblemBg = owned.emblemBg; changed = true; }
  if (changed) stage.update(cfg, 'emblem');
}

function commitOwned() {
  // copy every owned value of cfg into `owned`
  for (const slot of SPECIES[species].slots) {
    if (slot.items) { if (isOwned(species, slot, findItem(slot.items, cfg[slot.key]))) owned[slot.key] = cfg[slot.key]; }
  }
  for (const k of ['primary', 'secondary', 'emblemFgColor', 'emblemBgColor']) owned[k] = cfg[k];
  if (emblemOwned(species, 'fg', cfg.emblemFg)) owned.emblemFg = cfg.emblemFg;
  if (emblemOwned(species, 'bg', cfg.emblemBg)) owned.emblemBg = cfg.emblemBg;
  rememberLast();
}

// ---------------------------------------------------------------- header
function renderTop() {
  $('tabs').innerHTML = Object.entries(SPECIES).map(([id, s]) =>
    `<button class="tab ${id === species ? 'on' : ''}" data-sp="${id}">${s.label}</button>`).join('');
  $('creditVal').textContent = fmt(profile.credits);
  const r = rankFor(profile.lifetime);
  $('rankName').textContent = r.rank.name;
  $('rankBar').firstElementChild.style.width = `${Math.round(r.progress * 100)}%`;
  $('crumb').textContent = activeSlot ? `ARMORY  ›  ${activeSlot.label}` : `ARMORY  ›  ${SPECIES[species].label}`;
}

$('tabs').addEventListener('click', (e) => {
  const b = e.target.closest('.tab'); if (!b || b.dataset.sp === species) return;
  sfx.select();
  revertPreviews(); commitOwned();
  closeSlot(true);
  loadSpecies(b.dataset.sp, profile.last[b.dataset.sp]);
  stage.focus('full');
  renderTop(); renderCats();
});

function bumpCredits() {
  const c = $('credits'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
}

// ---------------------------------------------------------------- category list
function slotValueLabel(slot) {
  if (slot.type === 'color') return (PALETTE.find((p) => p.id === cfg[slot.key]) || PALETTE[0]).name;
  if (slot.type === 'emblem') return findItem(EMBLEM_FG, cfg.emblemFg).name;
  return findItem(slot.items, cfg[slot.key]).name;
}

function renderCats() {
  const slots = SPECIES[species].slots;
  let html = '';
  slots.forEach((s, i) => {
    if (i > 0 && (s.key === 'finish' || s.key === 'primary')) html += '<div class="cat-sep"></div>';
    html += `<button class="row ${activeSlot && activeSlot.key === s.key ? 'on' : ''}" data-slot="${s.key}"><span class="nm">${s.label}</span><span class="val">${esc(slotValueLabel(s))}</span></button>`;
  });
  $('cats').innerHTML = html;
}

$('cats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-slot]'); if (!b) return;
  const slot = SPECIES[species].slots.find((s) => s.key === b.dataset.slot);
  if (activeSlot && activeSlot.key === slot.key) { closeSlot(); return; }
  sfx.select();
  revertPreviews();
  openSlot(slot);
});

function openSlot(slot) {
  activeSlot = slot;
  stage.focus(slot.focus);
  $('items').classList.remove('hidden');
  $('itemsTitle').textContent = slot.label;
  selectedRow = null;
  if (slot.type === 'emblem') emblemTab = 'fg';
  renderItems();
  renderCats(); renderTop(); layoutPan();
}

function closeSlot(silent) {
  if (!activeSlot) return false;
  if (!silent) sfx.back();
  revertPreviews();
  activeSlot = null;
  $('items').classList.add('hidden'); $('info').classList.add('hidden'); $('emblemTabs').classList.add('hidden');
  stage.focus('full');
  renderCats(); renderTop(); layoutPan();
  return true;
}

function layoutPan() {
  // centre the model in the free area between the left menu and the right panel
  const left = $('cats').getBoundingClientRect().right;
  const right = activeSlot ? window.innerWidth - $('items').getBoundingClientRect().left : 0;
  stage.setPan(($('ui').classList.contains('hidden') ? 0 : (left - right) / 2));
}
window.addEventListener('resize', () => setTimeout(layoutPan, 50));

// ---------------------------------------------------------------- item panel
function renderItems() {
  const slot = activeSlot; const list = $('itemList');
  $('emblemTabs').classList.toggle('hidden', slot.type !== 'emblem');
  if (slot.type === 'color') {
    list.innerHTML = swatchGrid(cfg[slot.key]);
    $('info').classList.add('hidden');
    return;
  }
  if (slot.type === 'emblem') { renderEmblem(); return; }
  list.innerHTML = slot.items.map((it) => itemRow(it, isOwned(species, slot, it), cfg[slot.key] === it.id, owned[slot.key] === it.id, slot.type === 'swatchItems' ? it.hex : null)).join('');
  const cur = findItem(slot.items, cfg[slot.key]);
  showInfo(cur, isOwned(species, slot, cur), ownKey(species, slot));
  scrollToOn();
}

function itemRow(it, isOwn, on, equipped, hex, icon) {
  const right = isOwn ? '' : `<span class="lock">${LOCK}${fmt(it.price)}</span>`;
  const lead = hex ? `<span class="dot" style="background:${hex}"></span>` : icon || '';
  return `<button class="row ${on ? 'on' : ''} ${equipped ? 'eq' : ''}" data-id="${it.id}">${lead}<span class="nm">${esc(it.name)}</span>${right}</button>`;
}

function swatchGrid(sel) {
  const name = (PALETTE.find((p) => p.id === sel) || PALETTE[0]).name;
  return `<div class="swname">${esc(name)}</div><div class="swatches">${PALETTE.map((p) =>
    `<button class="sw ${p.id === sel ? 'on' : ''}" data-color="${p.id}" style="background:${p.hex}"></button>`).join('')}</div>`;
}

function scrollToOn() {
  const on = $('itemList').querySelector('.row.on');
  if (on) on.scrollIntoView({ block: 'nearest' });
}

let infoTarget = null;
function showInfo(item, isOwn, key) {
  infoTarget = { item, key };
  $('info').classList.remove('hidden');
  $('infoName').textContent = item.name.toUpperCase();
  $('infoDesc').textContent = item.desc || '';
  const st = $('infoStatus'); const btn = $('buyBtn');
  if (isOwn) {
    st.textContent = 'UNLOCKED'; st.className = '';
    btn.classList.add('hidden');
  } else {
    st.innerHTML = `${LOCK.replace('<svg', '<svg width="10" height="10" fill="currentColor"')} ${fmt(item.price)} CR`; st.className = 'locked';
    btn.classList.remove('hidden');
    btn.textContent = profile.credits >= item.price ? 'PURCHASE' : 'NEED CREDITS';
    btn.className = profile.credits >= item.price ? 'btn gold' : 'btn';
  }
}

$('itemList').addEventListener('click', (e) => {
  const slot = activeSlot; if (!slot) return;
  const sw = e.target.closest('[data-color]');
  if (sw) {
    sfx.move();
    if (slot.type === 'color') { setValue(slot.key, sw.dataset.color); commitOwned(); renderItems(); }
    else { const key = emblemTab === 'fgc' ? 'emblemFgColor' : 'emblemBgColor'; setValue(key, sw.dataset.color, 'emblem'); commitOwned(); renderEmblem(); }
    renderCats();
    return;
  }
  const row = e.target.closest('[data-id]'); if (!row) return;
  sfx.move();
  if (slot.type === 'emblem') {
    const key = emblemTab === 'fg' ? 'emblemFg' : 'emblemBg';
    setValue(key, row.dataset.id, 'emblem');
    if (emblemOwned(species, emblemTab, row.dataset.id)) commitOwned();
    renderEmblem(); renderCats();
    return;
  }
  setValue(slot.key, row.dataset.id);
  if (isOwned(species, slot, findItem(slot.items, row.dataset.id))) commitOwned();
  renderItems(); renderCats();
});

$('buyBtn').addEventListener('click', () => {
  if (!infoTarget) return;
  const { item, key } = infoTarget;
  if (profile.credits < item.price) {
    sfx.error();
    toast(`Need <b>${fmt(item.price - profile.credits)} CR</b> more — save characters to earn credits`, 'bad');
    return;
  }
  buy(key, item.id, item.price);
  sfx.buy(); bumpCredits();
  toast(`Unlocked <b>${esc(item.name)}</b>`, 'good');
  commitOwned();
  renderTop(); renderCats();
  if (activeSlot.type === 'emblem') renderEmblem(); else renderItems();
});

// ---------------------------------------------------------------- emblem editor
$('emblemTabs').innerHTML = [['fg', 'ICON'], ['bg', 'SHAPE'], ['fgc', 'ICON CLR'], ['bgc', 'SHAPE CLR']]
  .map(([id, l]) => `<button data-et="${id}">${l}</button>`).join('');
$('emblemTabs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-et]'); if (!b) return;
  sfx.move(); revertPreviews(); emblemTab = b.dataset.et; renderEmblem();
});

function emblemIcon(fg, bg) {
  const c = emblemCanvas({ fg, bg, fgColor: color(cfg.emblemFgColor), bgColor: color(cfg.emblemBgColor) }, 44);
  return `<img class="ico" src="${c.toDataURL()}">`;
}

function renderEmblem() {
  [...$('emblemTabs').children].forEach((b) => b.classList.toggle('on', b.dataset.et === emblemTab));
  const list = $('itemList');
  if (emblemTab === 'fgc' || emblemTab === 'bgc') {
    list.innerHTML = swatchGrid(cfg[emblemTab === 'fgc' ? 'emblemFgColor' : 'emblemBgColor']);
    $('info').classList.add('hidden');
    return;
  }
  const items = emblemTab === 'fg' ? EMBLEM_FG : EMBLEM_BG;
  const key = emblemTab === 'fg' ? 'emblemFg' : 'emblemBg';
  list.innerHTML = items.map((it) => itemRow(it, emblemOwned(species, emblemTab, it.id), cfg[key] === it.id, owned[key] === it.id, null,
    emblemTab === 'fg' ? emblemIcon(it.id, cfg.emblemBg) : emblemIcon(cfg.emblemFg, it.id))).join('');
  const cur = findItem(items, cfg[key]);
  showInfo({ ...cur, desc: emblemTab === 'fg' ? 'Emblem icon. Displayed on your chest plate.' : 'Emblem background shape.' },
    emblemOwned(species, emblemTab, cur.id), `emblem.${emblemTab}`);
  scrollToOn();
}

// ---------------------------------------------------------------- save
function defaultName() {
  const a = ['IRON', 'GREY', 'SILENT', 'RED', 'COLD', 'IVORY', 'NIGHT', 'STORM', 'ASH', 'VOID', 'GOLDEN', 'BLUE'];
  const n = species === 'elite' ? ['FANG', 'TALON', 'STALKER', 'BLADE', 'HUNTER', 'SHADE', 'SERPENT']
    : ['FALCON', 'VIPER', 'ANVIL', 'LANCE', 'HAMMER', 'RAVEN', 'TITAN', 'NOMAD'];
  return `${a[Math.random() * a.length | 0]} ${n[Math.random() * n.length | 0]}`;
}

function openSave() {
  const missing = unownedIn(species, cfg);
  const hash = configHash(species, cfg);
  const fresh = !profile.savedHashes.includes(hash);
  const reward = SAVE_BASE_REWARD + SAVE_PREMIUM_BONUS * premiumCount(species, cfg);
  const prev = loadedSave && profile.saves.find((s) => s.id === loadedSave);
  sfx.select();
  modal(`
    <div class="mhead">SAVE ${SPECIES[species].label}<span style="color:var(--dim);font-size:11px">${profile.saves.length}/${MAX_SAVES} SLOTS</span></div>
    <div class="mbody">
      <input id="saveName" class="field" maxlength="18" value="${esc(prev ? prev.name : defaultName())}">
      ${missing.length ? `<div class="warn">Purchase required before saving: ${esc(missing.join(', '))}</div>` :
        fresh ? `<div class="reward">NEW LOADOUT REWARD &nbsp;<b>+${fmt(reward)} CR</b><br><span style="font-size:11px">${SAVE_BASE_REWARD} base + ${SAVE_PREMIUM_BONUS} per premium item equipped</span></div>`
          : '<div class="reward">This exact loadout has already earned its reward. Change something to earn more credits.</div>'}
    </div>
    <div class="mfoot">
      <button class="btn" data-act="close">CANCEL</button>
      ${prev ? '<button class="btn" data-act="overwrite" ' + (missing.length ? 'disabled' : '') + '>OVERWRITE</button>' : ''}
      <button class="btn primary" data-act="save" ${missing.length ? 'disabled' : ''}>${prev ? 'SAVE NEW' : 'SAVE'}</button>
    </div>`, (act) => {
    if (act !== 'save' && act !== 'overwrite') return;
    const name = ($('saveName').value || defaultName()).trim().toUpperCase().slice(0, 18);
    if (act === 'save' && profile.saves.length >= MAX_SAVES) { sfx.error(); toast('All save slots are full — delete a loadout first', 'bad'); return false; }
    const thumb = stage.snapshot(150);
    const { reward: got, entry } = saveCharacter({ species, cfg, name, thumb, overwriteId: act === 'overwrite' ? loadedSave : null });
    loadedSave = entry.id;
    owned = { ...cfg }; rememberLast();
    sfx.save();
    if (got) { bumpCredits(); toast(`Loadout saved &nbsp;<b>+${fmt(got)} CR</b>`, 'good'); } else toast('Loadout saved');
    renderTop();
    if (activeSlot) renderItems();
  });
  setTimeout(() => { const f = $('saveName'); if (f) f.select(); }, 50);
}

// ---------------------------------------------------------------- loadouts
function openLoadouts() {
  sfx.select();
  const cards = profile.saves.map((s) => `
    <button class="card ${s.id === loadedSave ? 'cur' : ''}" data-load="${s.id}">
      <img src="${s.thumb || ''}" alt="">
      <div class="cn">${esc(s.name)}</div>
      <div class="cs">${SPECIES[s.species].label} · ${new Date(s.created).toLocaleDateString()}</div>
      <span class="del" data-del="${s.id}">✕</span>
    </button>`).join('');
  modal(`
    <div class="mhead">LOADOUTS<span style="color:var(--dim);font-size:11px">${profile.saves.length}/${MAX_SAVES}</span></div>
    <div class="mbody">${cards ? `<div class="grid">${cards}</div>` : '<div class="empty">No saved characters yet.<br>Customize your armor and press SAVE to earn credits.</div>'}</div>
    <div class="mfoot"><button class="btn" data-act="close">CLOSE</button></div>`, null, (e) => {
    const del = e.target.closest('[data-del]');
    if (del) {
      e.stopPropagation();
      const s = profile.saves.find((x) => x.id === del.dataset.del);
      confirmBox(`Delete <b style="color:#fff">${esc(s.name)}</b>? Credits already earned are kept.`, 'DELETE', () => {
        deleteSave(s.id); if (loadedSave === s.id) loadedSave = null; sfx.back(); openLoadouts();
      }, openLoadouts);
      return true;
    }
    const card = e.target.closest('[data-load]');
    if (card) {
      const s = profile.saves.find((x) => x.id === card.dataset.load);
      sfx.select();
      closeSlot(true);
      loadSpecies(s.species, s.config, s.id);
      stage.focus('full');
      renderTop(); renderCats(); closeModal();
      toast(`Loaded <b>${esc(s.name)}</b>`);
      return true;
    }
    return false;
  });
}

// ---------------------------------------------------------------- options
function openOptions() {
  sfx.select();
  const st = profile.settings;
  const seg = (name, opts, val) => `<div class="seg" data-seg="${name}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(val) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const totalItems = Object.values(profile.owned).reduce((n, l) => n + l.length, 0);
  modal(`
    <div class="mhead">OPTIONS</div>
    <div class="mbody">
      <div class="opt"><span>MUSIC</span>${seg('music', [[true, 'ON'], [false, 'OFF']], st.music)}</div>
      <div class="opt"><span>SOUND EFFECTS</span>${seg('sound', [[true, 'ON'], [false, 'OFF']], st.sound)}</div>
      <div class="opt"><span>GRAPHICS</span>${seg('quality', [['low', 'LOW'], ['balanced', 'MEDIUM'], ['high', 'HIGH']], st.quality)}</div>
      <div style="margin-top:10px">
        <div class="stat"><span>CREDITS EARNED (LIFETIME)</span><b>${fmt(profile.lifetime)}</b></div>
        <div class="stat"><span>ITEMS UNLOCKED</span><b>${totalItems}</b></div>
        <div class="stat"><span>SAVED LOADOUTS</span><b>${profile.saves.length}</b></div>
        <div class="stat"><span>NEXT RANK</span><b>${(() => { const r = rankFor(profile.lifetime); return r.next ? `${r.next.name} @ ${fmt(r.next.at)}` : 'MAX'; })()}</b></div>
      </div>
    </div>
    <div class="mfoot"><button class="btn danger" data-act="reset">RESET PROGRESS</button><span style="flex:1"></span><button class="btn primary" data-act="close">DONE</button></div>`,
  (act) => {
    if (act === 'reset') {
      confirmBox('Erase all credits, unlocks and saved characters? This cannot be undone.', 'ERASE', () => {
        profile.credits = 500; profile.lifetime = 0; profile.owned = {}; profile.saves = []; profile.savedHashes = [];
        profile.last = { species: 'spartan', spartan: null, elite: null };
        persist(true);
        closeSlot(true); loadSpecies('spartan', null); renderTop(); renderCats(); toast('Progress reset');
      }, openOptions);
      return false;
    }
  }, (e) => {
    const b = e.target.closest('.seg button'); if (!b) return false;
    const name = b.parentElement.dataset.seg; let v = b.dataset.v;
    if (v === 'true' || v === 'false') v = v === 'true';
    st[name] = v; persist(true);
    if (name === 'music') setMusic(v);
    if (name === 'sound') setSfx(v);
    if (name === 'quality') stage.setQuality(v);
    [...b.parentElement.children].forEach((x) => x.classList.toggle('on', x === b));
    sfx.move();
    return true;
  });
}

// ---------------------------------------------------------------- modal helpers
let modalAct = null, modalClick = null;
function modal(html, onAct, onClick) {
  $('mbox').innerHTML = html; $('modal').classList.remove('hidden');
  modalAct = onAct; modalClick = onClick;
}
function closeModal() { $('modal').classList.add('hidden'); $('mbox').innerHTML = ''; modalAct = modalClick = null; }
function confirmBox(msg, label, yes, back) {
  modal(`<div class="mhead">CONFIRM</div><div class="mbody">${msg}</div>
    <div class="mfoot"><button class="btn" data-act="no">CANCEL</button><button class="btn danger" data-act="yes">${label}</button></div>`,
  (act) => { if (act === 'yes') yes(); else if (back) back(); });
}
$('modal').addEventListener('click', (e) => {
  if (e.target === $('modal')) { sfx.back(); closeModal(); return; }
  if (modalClick && modalClick(e)) return;
  const a = e.target.closest('[data-act]'); if (!a || a.disabled) return;
  const act = a.dataset.act;
  if (act === 'close') { sfx.back(); closeModal(); return; }
  const fn = modalAct;
  const keep = fn ? fn(act) === false : false;
  if (!keep && fn === modalAct) closeModal();
});

let toastTimer;
function toast(html, kind = '') {
  const t = $('toast'); t.innerHTML = html; t.className = kind; void t.offsetWidth;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
}

// ---------------------------------------------------------------- footer + back
$('hSave').addEventListener('click', openSave);
$('hLoad').addEventListener('click', openLoadouts);
$('hSet').addEventListener('click', openOptions);
$('hBack').addEventListener('click', () => { if (!closeSlot()) sfx.back(); });

window.__armoryBack = () => {
  if (!$('modal').classList.contains('hidden')) { sfx.back(); closeModal(); return true; }
  if (!$('ui').classList.contains('hidden') && closeSlot()) return true;
  return false;
};
window.__armoryPause = (p) => {
  if (!stage) return;
  stage.paused = p;
  if (p) { suspendAudio(); persist(true); } else resumeAudio();
};
document.addEventListener('visibilitychange', () => window.__armoryPause(document.hidden));

// ---------------------------------------------------------------- touch: rotate + pinch
const pointers = new Map(); let pinchDist = 0;
$('stage').addEventListener('pointerdown', (e) => { $('stage').setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); pinchDist = 0; });
$('stage').addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId); if (!p || !stage) return;
  if (pointers.size === 1) stage.drag(e.clientX - p.x);
  else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const other = a === p ? b : a;
    const d = Math.hypot(e.clientX - other.x, e.clientY - other.y);
    if (pinchDist) stage.pinch(d / pinchDist);
    pinchDist = d;
  }
  p.x = e.clientX; p.y = e.clientY;
});
const up = (e) => { pointers.delete(e.pointerId); pinchDist = 0; };
$('stage').addEventListener('pointerup', up);
$('stage').addEventListener('pointercancel', up);
$('stage').addEventListener('wheel', (e) => stage && stage.pinch(e.deltaY < 0 ? 1.08 : 0.93), { passive: true });

// keyboard (desktop testing)
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Enter') { const s = $('mbox').querySelector('[data-act="save"]'); if (s) s.click(); } return; }
  if (e.key === 'Escape' || e.key === 'Backspace') window.__armoryBack();
});

boot();
