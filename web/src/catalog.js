// Item catalog: every customizable slot, every item and its credit price.
// All names and designs here are original to this app.

export const PALETTE = [
  { id: 'steel', name: 'Steel', hex: '#5b6066' },
  { id: 'silver', name: 'Silver', hex: '#a7adb3' },
  { id: 'white', name: 'Ivory', hex: '#d9d6cc' },
  { id: 'olive', name: 'Drab', hex: '#5e6b4e' },
  { id: 'sage', name: 'Sage', hex: '#7f8f6a' },
  { id: 'forest', name: 'Forest', hex: '#2f4a33' },
  { id: 'red', name: 'Red', hex: '#a3282a' },
  { id: 'crimson', name: 'Crimson', hex: '#6e1418' },
  { id: 'coral', name: 'Coral', hex: '#d0644f' },
  { id: 'orange', name: 'Orange', hex: '#d0741e' },
  { id: 'gold', name: 'Gold', hex: '#c79a2e' },
  { id: 'yellow', name: 'Yellow', hex: '#d8c13a' },
  { id: 'tan', name: 'Tan', hex: '#a68b62' },
  { id: 'brown', name: 'Brown', hex: '#5c4230' },
  { id: 'teal', name: 'Teal', hex: '#2d7f7a' },
  { id: 'cyan', name: 'Cyan', hex: '#3ba8c4' },
  { id: 'blue', name: 'Blue', hex: '#2c55a8' },
  { id: 'cobalt', name: 'Cobalt', hex: '#24357a' },
  { id: 'navy', name: 'Navy', hex: '#18213f' },
  { id: 'violet', name: 'Violet', hex: '#5a3a92' },
  { id: 'orchid', name: 'Orchid', hex: '#9a5aa8' },
  { id: 'pink', name: 'Rose', hex: '#c76b8e' },
  { id: 'charcoal', name: 'Charcoal', hex: '#2b2d30' },
  { id: 'black', name: 'Onyx', hex: '#141517' },
];

// Premium armor finishes are bought like any other item.
export const FINISHES = [
  { id: 'standard', name: 'Standard', price: 0, desc: 'Field-issue matte coating.', metal: 0.35, rough: 0.55 },
  { id: 'polished', name: 'Polished', price: 800, desc: 'Hand-buffed plating with a mirror sheen.', metal: 0.75, rough: 0.22 },
  { id: 'weathered', name: 'Weathered', price: 600, desc: 'Scuffed, sun-baked plates from a long campaign.', metal: 0.2, rough: 0.85 },
  { id: 'chrome', name: 'Chrome', price: 3500, desc: 'Ceremonial full-reflective alloy.', metal: 1.0, rough: 0.08 },
  { id: 'carbon', name: 'Carbon', price: 2200, desc: 'Woven composite shell. Light and dark.', metal: 0.1, rough: 0.4, carbon: true },
];

export const EMBLEM_FG = [
  { id: 'none', name: 'None', price: 0 },
  { id: 'chevron', name: 'Chevron', price: 0 },
  { id: 'star', name: 'Star', price: 0 },
  { id: 'bolt', name: 'Bolt', price: 300 },
  { id: 'crosshair', name: 'Crosshair', price: 300 },
  { id: 'wings', name: 'Wings', price: 600 },
  { id: 'flame', name: 'Flame', price: 600 },
  { id: 'fang', name: 'Fang', price: 800 },
  { id: 'eye', name: 'Eye', price: 900 },
  { id: 'crown', name: 'Crown', price: 1200 },
  { id: 'spear', name: 'Spearhead', price: 1000 },
  { id: 'atom', name: 'Orbit', price: 1500 },
];
export const EMBLEM_BG = [
  { id: 'none', name: 'None', price: 0 },
  { id: 'circle', name: 'Circle', price: 0 },
  { id: 'shield', name: 'Shield', price: 0 },
  { id: 'hex', name: 'Hexagon', price: 250 },
  { id: 'diamond', name: 'Diamond', price: 250 },
  { id: 'square', name: 'Square', price: 200 },
  { id: 'burst', name: 'Burst', price: 700 },
  { id: 'ring', name: 'Ring', price: 500 },
];

export const EFFECTS = [
  { id: 'none', name: 'None', price: 0, desc: 'No armor effect.' },
  { id: 'embers', name: 'Embers', price: 2500, desc: 'Smoldering sparks drift up from the armor.' },
  { id: 'static', name: 'Static', price: 3000, desc: 'Arcing electrical discharge crawls over the suit.' },
  { id: 'rings', name: 'Orbitals', price: 3500, desc: 'Rings of hard light orbit the wearer.' },
  { id: 'motes', name: 'Fireflies', price: 4000, desc: 'Drifting points of light circle in the air.' },
  { id: 'aura', name: 'Aura', price: 6000, desc: 'A pulsing column of energy. For legends only.' },
];

const SPARTAN = {
  helmet: [
    { id: 'vanguard', name: 'Vanguard', price: 0, desc: 'Standard-issue assault helmet with a wide panoramic visor.' },
    { id: 'rook', name: 'Rook', price: 750, desc: 'Angular command helmet with a narrow slit visor and comms spine.' },
    { id: 'nomad', name: 'Nomad', price: 1500, desc: 'Long-range scout helm with twin optical lenses and a raised crest.' },
    { id: 'kestrel', name: 'Kestrel', price: 1200, desc: 'Aerodynamic jump-trooper helmet with swept-back fins.' },
    { id: 'bulwark', name: 'Bulwark', price: 2000, desc: 'Heavy breacher helmet. Triple-layer ceramic plating and rebreather jaw.' },
    { id: 'harrier', name: 'Harrier', price: 3000, desc: 'Aggressive vanguard helm with a blade crest and heavy brow.' },
  ],
  visor: [
    { id: 'gold', name: 'Gold', price: 0, hex: '#e0a43a', desc: 'Polarized gold reflective coating.' },
    { id: 'silver', name: 'Silver', price: 300, hex: '#c8d2da', desc: 'High-albedo mirror visor.' },
    { id: 'cyan', name: 'Cyan', price: 400, hex: '#35c2e0', desc: 'Low-light enhancement tint.' },
    { id: 'emerald', name: 'Emerald', price: 400, hex: '#2fb36b', desc: 'Jungle-pattern spectral filter.' },
    { id: 'crimson', name: 'Crimson', price: 600, hex: '#d03a32', desc: 'Thermal-tuned red visor.' },
    { id: 'amethyst', name: 'Amethyst', price: 800, hex: '#9a5ae0', desc: 'Experimental violet layering.' },
    { id: 'obsidian', name: 'Obsidian', price: 800, hex: '#20242a', desc: 'Blackout visor. Gives nothing away.' },
    { id: 'prismatic', name: 'Prismatic', price: 2500, hex: '#ff7ad9', desc: 'Iridescent shifting coating.', prismatic: true },
  ],
  chest: [
    { id: 'standard', name: 'Standard', price: 0, desc: 'Standard torso plating with integrated collar.' },
    { id: 'assault', name: 'Assault Rig', price: 600, desc: 'Front-mounted utility pouches for extended deployments.' },
    { id: 'vest', name: 'Plated Vest', price: 900, desc: 'Overlapping ablative slats across the chest.' },
    { id: 'breacher', name: 'Breacher', price: 1200, desc: 'Diagonal munitions bandolier with charge canisters.' },
    { id: 'comms', name: 'Commlink', price: 1500, desc: 'Back-mounted long-range transmitter with whip antenna.' },
    { id: 'heavy', name: 'Juggernaut', price: 2000, desc: 'Reinforced layered cuirass with raised gorget.' },
  ],
  shoulderL: 'shoulder',
  shoulderR: 'shoulder',
  shoulder: [
    { id: 'standard', name: 'Standard', price: 0, desc: 'Curved deflector pauldron.' },
    { id: 'layered', name: 'Layered', price: 500, desc: 'Three overlapping articulated plates.' },
    { id: 'blade', name: 'Blade', price: 900, desc: 'Angular pauldron with a raised deflector fin.' },
    { id: 'bruiser', name: 'Bruiser', price: 1500, desc: 'Oversized impact block for close-quarters work.' },
    { id: 'guardian', name: 'Guardian', price: 1800, desc: 'Ringed collar guard with rivetted strap.' },
  ],
  wrist: [
    { id: 'standard', name: 'Standard', price: 0, desc: 'Reinforced forearm guard.' },
    { id: 'tactical', name: 'Tactical Pad', price: 400, desc: 'Wrist-mounted holographic data pad.' },
    { id: 'cuffed', name: 'Cuffed', price: 700, desc: 'Heavy flared gauntlet cuffs.' },
    { id: 'blade', name: 'Wrist Blade', price: 1600, desc: 'Retractable forearm blade, deployed.' },
  ],
  utility: [
    { id: 'pouch', name: 'Pouch', price: 0, desc: 'Basic thigh pouch.' },
    { id: 'holster', name: 'Holster', price: 500, desc: 'Sidearm holster on the right thigh.' },
    { id: 'knife', name: 'Combat Knife', price: 700, desc: 'Sheathed fighting knife.' },
    { id: 'canister', name: 'Canisters', price: 900, desc: 'Pair of coolant canisters.' },
    { id: 'medkit', name: 'Field Medic', price: 1100, desc: 'Biofoam medical kit with marking.' },
  ],
  knees: [
    { id: 'standard', name: 'Standard', price: 0, desc: 'Basic knee caps.' },
    { id: 'guard', name: 'Guard', price: 500, desc: 'Extended knee guards.' },
    { id: 'greaves', name: 'Greaves', price: 1200, desc: 'Full-length shin greaves.' },
    { id: 'armored', name: 'Armored', price: 1800, desc: 'Heavy layered leg armor.' },
  ],
};

const ELITE = {
  helmet: [
    { id: 'stalker', name: 'Stalker', price: 0, desc: 'Close-fitting hunter helm with a low swept crest.' },
    { id: 'prowler', name: 'Prowler', price: 900, desc: 'Ridged night-raid helm with side fins.' },
    { id: 'crested', name: 'Crested', price: 1500, desc: 'Tall ceremonial crest. Marks a veteran of many hunts.' },
    { id: 'tempest', name: 'Tempest', price: 2200, desc: 'Twin-horned storm helm with glowing brow channels.' },
    { id: 'warlord', name: 'Warlord', price: 3500, desc: 'Towering crown-crest helm worn by fleet commanders.' },
  ],
  harness: [
    { id: 'skirmish', name: 'Skirmish', price: 0, desc: 'Light combat harness.' },
    { id: 'raider', name: 'Raider', price: 800, desc: 'Ridged harness with a forward energy channel.' },
    { id: 'champion', name: 'Champion', price: 1600, desc: 'Layered plates with a radiant core.' },
    { id: 'overseer', name: 'Overseer', price: 2400, desc: 'High-collared command harness with spinal fins.' },
  ],
  shoulder: [
    { id: 'swept', name: 'Swept', price: 0, desc: 'Curved deflector plates.' },
    { id: 'flared', name: 'Flared', price: 700, desc: 'Wide upturned pauldrons.' },
    { id: 'spined', name: 'Spined', price: 1200, desc: 'Plates fitted with rear-facing spines.' },
    { id: 'crescent', name: 'Crescent', price: 1800, desc: 'Sweeping crescent guards with energy seams.' },
  ],
  wrist: [
    { id: 'banded', name: 'Banded', price: 0, desc: 'Segmented forearm bands.' },
    { id: 'spurred', name: 'Spurred', price: 600, desc: 'Gauntlets with a rear spur.' },
    { id: 'gilded', name: 'Glowing', price: 1400, desc: 'Gauntlets laced with energy filament.' },
  ],
  legs: [
    { id: 'strider', name: 'Strider', price: 0, desc: 'Light thigh and shin plates.' },
    { id: 'raptor', name: 'Raptor', price: 900, desc: 'Ridged plates with hooked knee guards.' },
    { id: 'bladed', name: 'Bladed', price: 1700, desc: 'Heavy greaves with forward blades.' },
  ],
  energy: [
    { id: 'sky', name: 'Azure', price: 0, hex: '#4fc8ff', desc: 'Standard energy coupling.' },
    { id: 'violet', name: 'Violet', price: 600, hex: '#a35bff', desc: 'Sanctified violet plasma.' },
    { id: 'venom', name: 'Venom', price: 600, hex: '#7dff5a', desc: 'Unstable green discharge.' },
    { id: 'ember', name: 'Ember', price: 900, hex: '#ff8a2a', desc: 'Molten orange core.' },
    { id: 'solar', name: 'Solar', price: 1200, hex: '#ffe066', desc: 'Blinding golden radiance.' },
    { id: 'blood', name: 'Bloodfire', price: 1500, hex: '#ff2d3c', desc: 'Reserved for those who never retreat.' },
  ],
  skin: [
    { id: 'slate', name: 'Slate', price: 0, hex: '#4b4a46', desc: 'Common hide tone.' },
    { id: 'umber', name: 'Umber', price: 0, hex: '#5a4636', desc: 'Warm dark hide.' },
    { id: 'ash', name: 'Ash', price: 300, hex: '#77756d', desc: 'Pale grey hide.' },
    { id: 'moss', name: 'Moss', price: 400, hex: '#4b5a3c', desc: 'Swamp-world clans.' },
    { id: 'ochre', name: 'Ochre', price: 500, hex: '#8a6a3a', desc: 'Desert-world clans.' },
    { id: 'abyss', name: 'Abyss', price: 800, hex: '#26303a', desc: 'Deep-world clans. Rare.' },
  ],
};

// Ordered menu definition per species. `items` refers to a list above.
export const SPECIES = {
  spartan: {
    label: 'SPARTAN',
    slots: [
      { key: 'helmet', label: 'HELMET', items: SPARTAN.helmet, focus: 'head' },
      { key: 'visor', label: 'VISOR', items: SPARTAN.visor, focus: 'head', type: 'swatchItems' },
      { key: 'chest', label: 'CHEST', items: SPARTAN.chest, focus: 'chest' },
      { key: 'shoulderL', label: 'LEFT SHOULDER', items: SPARTAN.shoulder, focus: 'shoulderL', own: 'shoulder' },
      { key: 'shoulderR', label: 'RIGHT SHOULDER', items: SPARTAN.shoulder, focus: 'shoulderR', own: 'shoulder' },
      { key: 'wrist', label: 'WRIST', items: SPARTAN.wrist, focus: 'arms' },
      { key: 'utility', label: 'UTILITY', items: SPARTAN.utility, focus: 'legs' },
      { key: 'knees', label: 'KNEES', items: SPARTAN.knees, focus: 'legs' },
      { key: 'finish', label: 'ARMOR FINISH', items: FINISHES, focus: 'full' },
      { key: 'effect', label: 'ARMOR EFFECT', items: EFFECTS, focus: 'full' },
      { key: 'primary', label: 'PRIMARY COLOR', type: 'color', focus: 'full' },
      { key: 'secondary', label: 'SECONDARY COLOR', type: 'color', focus: 'full' },
      { key: 'emblem', label: 'EMBLEM', type: 'emblem', focus: 'chest' },
    ],
    defaults: {
      helmet: 'vanguard', visor: 'gold', chest: 'standard', shoulderL: 'standard', shoulderR: 'standard',
      wrist: 'standard', utility: 'pouch', knees: 'standard', finish: 'standard', effect: 'none',
      primary: 'olive', secondary: 'olive', emblemFg: 'chevron', emblemBg: 'shield',
      emblemFgColor: 'white', emblemBgColor: 'charcoal',
    },
  },
  elite: {
    label: 'ELITE',
    slots: [
      { key: 'helmet', label: 'HELMET', items: ELITE.helmet, focus: 'head' },
      { key: 'harness', label: 'HARNESS', items: ELITE.harness, focus: 'chest' },
      { key: 'shoulder', label: 'SHOULDERS', items: ELITE.shoulder, focus: 'chest' },
      { key: 'wrist', label: 'GAUNTLETS', items: ELITE.wrist, focus: 'arms' },
      { key: 'legs', label: 'GREAVES', items: ELITE.legs, focus: 'legs' },
      { key: 'energy', label: 'ENERGY', items: ELITE.energy, focus: 'full', type: 'swatchItems' },
      { key: 'skin', label: 'HIDE', items: ELITE.skin, focus: 'head', type: 'swatchItems' },
      { key: 'finish', label: 'ARMOR FINISH', items: FINISHES, focus: 'full' },
      { key: 'effect', label: 'ARMOR EFFECT', items: EFFECTS, focus: 'full' },
      { key: 'primary', label: 'PRIMARY COLOR', type: 'color', focus: 'full' },
      { key: 'secondary', label: 'SECONDARY COLOR', type: 'color', focus: 'full' },
      { key: 'emblem', label: 'EMBLEM', type: 'emblem', focus: 'chest' },
    ],
    defaults: {
      helmet: 'stalker', harness: 'skirmish', shoulder: 'swept', wrist: 'banded', legs: 'strider',
      energy: 'sky', skin: 'slate', finish: 'standard', effect: 'none',
      primary: 'cobalt', secondary: 'silver', emblemFg: 'fang', emblemBg: 'none',
      emblemFgColor: 'cyan', emblemBgColor: 'black',
    },
  },
};

// Ownership is tracked per "list" so shared lists (finishes, effects, shoulders) unlock once.
export function ownKey(species, slot) {
  if (slot.key === 'finish' || slot.key === 'effect') return slot.key;
  return `${species}.${slot.own || slot.key}`;
}

export function findItem(list, id) {
  return list.find((i) => i.id === id) || list[0];
}

export function color(id) {
  return (PALETTE.find((p) => p.id === id) || PALETTE[0]).hex;
}

export const RANKS = [
  { name: 'RECRUIT', at: 0 },
  { name: 'PRIVATE', at: 1000 },
  { name: 'CORPORAL', at: 2500 },
  { name: 'SERGEANT', at: 5000 },
  { name: 'STAFF SERGEANT', at: 8000 },
  { name: 'WARRANT OFFICER', at: 12000 },
  { name: 'LIEUTENANT', at: 17000 },
  { name: 'CAPTAIN', at: 24000 },
  { name: 'MAJOR', at: 32000 },
  { name: 'COMMANDER', at: 42000 },
  { name: 'COLONEL', at: 55000 },
  { name: 'BRIGADIER', at: 70000 },
  { name: 'GENERAL', at: 90000 },
];

export function rankFor(lifetime) {
  let idx = 0;
  RANKS.forEach((r, i) => { if (lifetime >= r.at) idx = i; });
  const next = RANKS[idx + 1];
  return { idx, rank: RANKS[idx], next, progress: next ? (lifetime - RANKS[idx].at) / (next.at - RANKS[idx].at) : 1 };
}
