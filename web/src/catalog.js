import { SPARTAN_EXTRA } from './spartan.js';
import { SPARTAN_HELMET_DESC } from './helmets.js';
import { HS_HELMET_DESC } from './hshelm.js';
import { ELITE_EXTRA } from './elite.js';
import { ELITE_HELMET_DESC } from './elitehead.js';
import { SPARTAN_POSES, ELITE_POSES } from './poses.js';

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
  { id: 'gunmetal', name: 'Gunmetal', hex: '#3d4249' },
  { id: 'slate', name: 'Slate', hex: '#4f5d6b' },
  { id: 'sand', name: 'Sand', hex: '#c9b48a' },
  { id: 'khaki', name: 'Khaki', hex: '#8f8660' },
  { id: 'moss', name: 'Moss', hex: '#4e5c2b' },
  { id: 'lime', name: 'Lime', hex: '#8cbf3a' },
  { id: 'emerald', name: 'Emerald', hex: '#1f8a55' },
  { id: 'mint', name: 'Mint', hex: '#7ccfae' },
  { id: 'ice', name: 'Ice', hex: '#a9d4e6' },
  { id: 'sky', name: 'Sky', hex: '#5f9ed8' },
  { id: 'indigo', name: 'Indigo', hex: '#33307a' },
  { id: 'plum', name: 'Plum', hex: '#5a2849' },
  { id: 'magenta', name: 'Magenta', hex: '#b32f86' },
  { id: 'salmon', name: 'Salmon', hex: '#e08a74' },
  { id: 'rust', name: 'Rust', hex: '#8c3d1e' },
  { id: 'bronze', name: 'Bronze', hex: '#8c6a34' },
  { id: 'copper', name: 'Copper', hex: '#b06a3b' },
  { id: 'burgundy', name: 'Burgundy', hex: '#4c1222' },
  { id: 'bone', name: 'Bone', hex: '#e8e1cf' },
  { id: 'snow', name: 'Snow', hex: '#f2f4f5' },
];

// Premium armor finishes are bought like any other item.
export const FINISHES = [
  { id: 'standard', name: 'Standard', price: 0, desc: 'Field-issue matte coating.', metal: 0.35, rough: 0.55 },
  { id: 'polished', name: 'Polished', price: 800, desc: 'Hand-buffed plating with a mirror sheen.', metal: 0.75, rough: 0.22 },
  { id: 'weathered', name: 'Weathered', price: 600, desc: 'Scuffed, sun-baked plates from a long campaign.', metal: 0.2, rough: 0.85 },
  { id: 'chrome', name: 'Chrome', price: 3500, desc: 'Ceremonial full-reflective alloy.', metal: 1.0, rough: 0.08 },
  { id: 'carbon', name: 'Carbon', price: 2200, desc: 'Woven composite shell. Light and dark.', metal: 0.1, rough: 0.4, carbon: true },
  { id: 'satin', name: 'Satin', price: 400, desc: 'Soft low-gloss sheen.', metal: 0.45, rough: 0.38 },
  { id: 'gunmetal', name: 'Gunmetal', price: 500, desc: 'Dark, oiled metal plating.', metal: 0.9, rough: 0.3, pattern: 'brushed' },
  { id: 'brushed', name: 'Brushed', price: 600, desc: 'Fine directional machining marks.', metal: 0.8, rough: 0.32, pattern: 'brushed' },
  { id: 'ceramic', name: 'Ceramic', price: 700, desc: 'Glossy fired ceramic tiles.', metal: 0.0, rough: 0.18, pattern: 'tiles' },
  { id: 'pearl', name: 'Pearl', price: 900, desc: 'Lustrous nacre coating.', metal: 0.55, rough: 0.12 },
  { id: 'scarred', name: 'Battle-Scarred', price: 1000, desc: 'Gouged and burned from a hundred fights.', metal: 0.4, rough: 0.65, pattern: 'scratches' },
  { id: 'rusted', name: 'Rusted', price: 1100, desc: 'Left out in the rain on a dead world.', metal: 0.3, rough: 0.9, pattern: 'rust' },
  { id: 'woodland', name: 'Woodland Camo', price: 1200, desc: 'Blotched forest pattern.', metal: 0.15, rough: 0.7, pattern: 'camo' },
  { id: 'desert', name: 'Desert Camo', price: 1200, desc: 'Sun-faded dune pattern.', metal: 0.15, rough: 0.75, pattern: 'camo2' },
  { id: 'urban', name: 'Urban Camo', price: 1400, desc: 'Hard-edged city blocks.', metal: 0.2, rough: 0.6, pattern: 'urban' },
  { id: 'digital', name: 'Digital Camo', price: 1600, desc: 'Pixelated disruption pattern.', metal: 0.2, rough: 0.6, pattern: 'digital' },
  { id: 'arctic', name: 'Arctic Camo', price: 1600, desc: 'Broken white and grey.', metal: 0.15, rough: 0.6, pattern: 'arctic' },
  { id: 'tiger', name: 'Tiger Stripe', price: 1800, desc: 'Jungle hunter stripes.', metal: 0.2, rough: 0.6, pattern: 'tiger' },
  { id: 'hex', name: 'Hex Lattice', price: 2000, desc: 'Honeycomb armor weave.', metal: 0.6, rough: 0.35, pattern: 'hex' },
  { id: 'hazard', name: 'Hazard', price: 2200, desc: 'Warning stripes. Stay back.', metal: 0.3, rough: 0.5, pattern: 'hazard' },
  { id: 'circuit', name: 'Circuit', price: 2600, desc: 'Etched conductive traces.', metal: 0.7, rough: 0.3, pattern: 'circuit' },
  { id: 'scales', name: 'Scaled', price: 2800, desc: 'Overlapping reptilian scales.', metal: 0.5, rough: 0.35, pattern: 'scales' },
  { id: 'damascus', name: 'Damascus', price: 3200, desc: 'Folded-steel ripple pattern.', metal: 0.9, rough: 0.25, pattern: 'damascus' },
  { id: 'forged', name: 'Forged', price: 3800, desc: 'Hammered, hand-forged plates.', metal: 0.85, rough: 0.35, pattern: 'hammered' },
  { id: 'obsidianf', name: 'Volcanic', price: 4500, desc: 'Black glass veined with cracks.', metal: 0.6, rough: 0.1, pattern: 'cracks' },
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
  { id: 'skull', name: 'Skull', price: 400 }, { id: 'swords', name: 'Crossed Blades', price: 500 },
  { id: 'anchor', name: 'Anchor', price: 400 }, { id: 'heart', name: 'Heart', price: 300 },
  { id: 'moon', name: 'Crescent Moon', price: 400 }, { id: 'sun', name: 'Sun', price: 500 },
  { id: 'paw', name: 'Paw', price: 600 }, { id: 'claws', name: 'Claw Marks', price: 700 },
  { id: 'trident', name: 'Trident', price: 800 }, { id: 'hammer', name: 'Hammer', price: 700 },
  { id: 'compass', name: 'Compass Star', price: 900 }, { id: 'feather', name: 'Feather', price: 800 },
  { id: 'hourglass', name: 'Hourglass', price: 900 }, { id: 'infinity', name: 'Infinity', price: 1000 },
  { id: 'shuriken', name: 'Shuriken', price: 1000 }, { id: 'snowflake', name: 'Snowflake', price: 1100 },
  { id: 'leaf', name: 'Leaf', price: 600 }, { id: 'gem', name: 'Gem', price: 1200 },
  { id: 'arrows', name: 'Arrows', price: 1200 }, { id: 'tower', name: 'Tower', price: 1400 },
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
  { id: 'octagon', name: 'Octagon', price: 250 }, { id: 'triangle', name: 'Triangle', price: 250 },
  { id: 'invtri', name: 'Inverted Triangle', price: 250 }, { id: 'pentagon', name: 'Pentagon', price: 300 },
  { id: 'star4', name: 'Four Point Star', price: 400 }, { id: 'star6', name: 'Six Point Star', price: 400 },
  { id: 'cross', name: 'Cross', price: 400 }, { id: 'rsquare', name: 'Rounded Square', price: 300 },
  { id: 'oval', name: 'Oval', price: 300 }, { id: 'dring', name: 'Double Ring', price: 600 },
  { id: 'banner', name: 'Banner', price: 600 }, { id: 'chevbg', name: 'Chevron', price: 500 },
  { id: 'gear', name: 'Gear', price: 800 }, { id: 'heater', name: 'Heater Shield', price: 500 },
  { id: 'kite', name: 'Kite', price: 500 }, { id: 'wreath', name: 'Wreath', price: 1000 },
  { id: 'flag', name: 'Flag', price: 700 }, { id: 'split', name: 'Split Circle', price: 600 },
  { id: 'crescent', name: 'Crescent', price: 600 }, { id: 'badge', name: 'Badge', price: 900 },
];

export const EFFECTS = [
  { id: 'none', name: 'None', price: 0, desc: 'No armor effect.' },
  { id: 'embers', name: 'Embers', price: 2500, desc: 'Smoldering sparks drift up from the armor.' },
  { id: 'static', name: 'Static', price: 3000, desc: 'Arcing electrical discharge crawls over the suit.' },
  { id: 'rings', name: 'Orbitals', price: 3500, desc: 'Rings of hard light orbit the wearer.' },
  { id: 'motes', name: 'Fireflies', price: 4000, desc: 'Drifting points of light circle in the air.' },
  { id: 'aura', name: 'Aura', price: 6000, desc: 'A pulsing column of energy. For legends only.' },
  { id: 'frost', name: 'Frostfall', price: 2000, desc: 'Snow drifts down around you.', fx: ['fall', '#cfefff', 80, 0.06, 0.25] },
  { id: 'inferno', name: 'Inferno', price: 4500, desc: 'A roaring column of flame.', fx: ['rise', '#ff5a1a', 140, 0.09, 0.45] },
  { id: 'toxic', name: 'Toxic Fumes', price: 2500, desc: 'Slow green vapor seeps out.', fx: ['rise', '#7dff5a', 60, 0.14, 0.12] },
  { id: 'bloodmoon', name: 'Blood Moon', price: 3000, desc: 'Crimson motes orbit slowly.', fx: ['orbit', '#ff2d3c', 70, 0.07, 0.3] },
  { id: 'helix', name: 'Helix', price: 3500, desc: 'A double spiral of light.', fx: ['helix', '#4fe0ff', 90, 0.06, 0.6] },
  { id: 'shockwave', name: 'Shockwave', price: 3000, desc: 'Pulses ripple out across the floor.', fx: ['pulse', '#66e0ff', 3, 0, 0.5] },
  { id: 'voidswarm', name: 'Void Swarm', price: 4000, desc: 'A restless cloud of dark sparks.', fx: ['swarm', '#a35bff', 90, 0.06, 0.8] },
  { id: 'cyclone', name: 'Cyclone', price: 4000, desc: 'A spinning funnel of wind-blown sparks.', fx: ['vortex', '#bfe9ff', 120, 0.05, 1.2] },
  { id: 'starlight', name: 'Starlight', price: 2200, desc: 'Gentle white stars hang in the air.', fx: ['orbit', '#ffffff', 60, 0.05, 0.15] },
  { id: 'lightning', name: 'Lightning Cage', price: 3800, desc: 'Crackling blue energy.', fx: ['flicker', '#5fb8ff', 110, 0.06, 0] },
  { id: 'sunring', name: 'Sun Crown', price: 5000, desc: 'A ring of light above the head.', fx: ['crown', '#ffd76a', 60, 0.07, 0.7] },
  { id: 'spectral', name: 'Spectral', price: 4200, desc: 'A ghostly green column.', fx: ['aura', '#7dffb2', 40, 0.05, 0.3] },
  { id: 'glitch', name: 'Glitch', price: 3300, desc: 'Corrupted magenta pixels.', fx: ['flicker', '#ff3ad0', 90, 0.07, 0] },
  { id: 'pollen', name: 'Pollen', price: 1800, desc: 'Golden specks drift lazily.', fx: ['swarm', '#ffe066', 70, 0.04, 0.25] },
  { id: 'ashstorm', name: 'Ash Storm', price: 2800, desc: 'Grey ash whirls about.', fx: ['vortex', '#9a9a9a', 110, 0.06, 0.8] },
  { id: 'plasma', name: 'Plasma Orbit', price: 3600, desc: 'Violet bolts circle fast.', fx: ['orbit', '#b97aff', 50, 0.08, 1.4] },
  { id: 'bubbles', name: 'Bubbles', price: 1500, desc: 'Rising bubbles. Inexplicable.', fx: ['rise', '#9fe8ff', 40, 0.12, 0.2] },
  { id: 'confetti', name: 'Confetti', price: 2600, desc: 'A celebration that never ends.', fx: ['fall', 'rainbow', 120, 0.06, 0.35] },
  { id: 'emberhelix', name: 'Firewheel', price: 4800, desc: 'Spiraling embers.', fx: ['helix', '#ff8a2a', 110, 0.07, 0.9] },
  { id: 'goldcrown', name: 'Halo of Sparks', price: 5500, desc: 'Gold sparks orbit above the head.', fx: ['crown', '#fff1a8', 100, 0.05, 1.5] },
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
    ...[['amber', 'Amber', '#ff9d1a'], ['sunset', 'Sunset', '#ff6a3d'], ['rose', 'Rose', '#ff7aa8'], ['magenta', 'Magenta', '#e03ad0'],
      ['indigo', 'Indigo', '#5a4dff'], ['azure', 'Azure', '#3a8dff'], ['teal', 'Teal', '#20c2b0'], ['lime', 'Lime', '#a6ff3a'],
      ['mint', 'Mint', '#7affc8'], ['ice', 'Ice', '#cdf4ff'], ['pearl', 'Pearl', '#f0e8f8'], ['bronze', 'Bronze', '#b07a3a'],
      ['copper', 'Copper', '#d0703a'], ['ruby', 'Ruby', '#b0102a'], ['sapphire', 'Sapphire', '#1a3ab0'], ['jade', 'Jade', '#1a8a5a'],
      ['smoke', 'Smoke', '#5a5f66'], ['midnight', 'Midnight', '#141a3a'], ['citrine', 'Citrine', '#ffd23a']]
      .map(([id, name, hex], i) => ({ id, name, hex, price: 300 + i * 60, desc: `${name}-tinted reflective coating.` })),
    { id: 'aurora', name: 'Aurora', price: 4000, hex: '#3affc8', desc: 'Slow-shifting polar lights.', prismatic: true },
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

SPARTAN.helmet.push(...SPARTAN_EXTRA.helmet);
SPARTAN.chest.push(...SPARTAN_EXTRA.chest);
SPARTAN.shoulder.push(...SPARTAN_EXTRA.shoulder);
SPARTAN.wrist.push(...SPARTAN_EXTRA.wrist);
SPARTAN.utility.push(...SPARTAN_EXTRA.utility);
SPARTAN.knees.push(...SPARTAN_EXTRA.knees);
SPARTAN.helmet.push(
  { id: 'sentrymk', name: 'Sentry', price: 2600 }, { id: 'paragon', name: 'Paragon', price: 2400 },
  { id: 'lighthouse', name: 'Lighthouse', price: 3000 }, { id: 'seal', name: 'Vacuum Seal', price: 2800 },
  { id: 'breaker', name: 'Breaker', price: 2700 }, { id: 'overwatch', name: 'Overwatch', price: 3200 },
  { id: 'strider', name: 'Strider', price: 2900 }, { id: 'bulb', name: 'Pressure Pilot', price: 3100 },
  { id: 'trooper', name: 'Drop Trooper', price: 2300 }, { id: 'riptide', name: 'Riptide', price: 2500 });
SPARTAN.chest.push(
  { id: 'bastionplate', name: 'Bastion Plate', price: 2600, desc: 'Tall shoulder yokes, side vents and a sternum plate.' },
  { id: 'rockslide', name: 'Rockslide', price: 2800, desc: 'Chunky segmented slabs over chest and abdomen.' },
  { id: 'carrier', name: 'Plate Carrier', price: 2200, desc: 'Yoked carrier with a buckled center strap.' },
  { id: 'sensorrig', name: 'Sensor Rig', price: 2700, desc: 'Yoked plate with an abdominal sensor module.' },
  { id: 'wedge', name: 'Wedge', price: 3000, desc: 'V-shaped plating with side and chest lights.' },
  { id: 'desertcarrier', name: 'Desert Carrier', price: 2500, desc: 'Field carrier with side clips and a center plate.' },
  { id: 'bracerplate', name: 'Bracer Plate', price: 2600, desc: 'Layered chest and stacked abdominal plates.' },
  { id: 'shadowplate', name: 'Shadow Plate', price: 2900, desc: 'Diagonal sling plate over a squared chest.' });
SPARTAN.shoulder.push(
  { id: 'ribbed', name: 'Ribbed', price: 1600, desc: 'Boxy pauldron with vent slots.' },
  { id: 'tiered', name: 'Tiered', price: 1700, desc: 'Domed pad with stepped top plates.' },
  { id: 'inset', name: 'Inset', price: 1500, desc: 'Broad pad with a recessed accent panel.' },
  { id: 'device', name: 'Device Mount', price: 1900, desc: 'Pauldron carrying a sealed equipment box.' },
  { id: 'beacon', name: 'Beacon', price: 1800, desc: 'Pad with an inspection window and lamp.' },
  { id: 'peaked', name: 'Peaked', price: 1700, desc: 'Tall pointed pad with sensor dots.' },
  { id: 'antenna', name: 'Twin Antenna', price: 2000, desc: 'Angular pad with paired antennas.' },
  { id: 'handle', name: 'Carry Handle', price: 1600, desc: 'Rounded pad with hex plates and a grab handle.' },
  { id: 'crimsonfacet', name: 'Faceted', price: 2100, desc: 'Hard-faceted pad with metal inserts.' });
SPARTAN.helmet.forEach((h) => { const d = HS_HELMET_DESC[h.id] || SPARTAN_HELMET_DESC[h.id]; if (d) h.desc = d; });

const poseItems = (list) => list.map(({ id, name, desc }) => ({ id, name, desc, price: 0 }));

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
    ...[['frost', 'Frost', '#c8f4ff'], ['abyss', 'Abyssal', '#2a3aff'], ['rose', 'Rose', '#ff6ab0'], ['teal', 'Teal', '#2affd0'],
      ['amber', 'Amber', '#ffb02a'], ['lilac', 'Lilac', '#d2a6ff'], ['toxic', 'Toxic', '#c8ff2a'], ['white', 'White Star', '#ffffff'],
      ['magenta', 'Magenta', '#ff2ad8'], ['cyan', 'Cyan', '#2ae8ff'], ['scarlet', 'Scarlet', '#ff4a2a'], ['jade', 'Jade', '#2aff8a'],
      ['indigo', 'Indigo', '#6a4aff'], ['gold', 'Gold', '#ffd700'], ['coral', 'Coral', '#ff7f6a'], ['ice', 'Glacier', '#9ad8ff'],
      ['plasma', 'Plasma', '#8a2aff'], ['sun', 'Sunflare', '#fff06a'], ['ember', 'Dying Ember', '#c84a1a'], ['spirit', 'Spirit', '#aaffee']]
      .map(([id, name, hex], i) => ({ id: 'e_' + id, name, hex, price: 500 + i * 100, desc: `${name} energy coupling.` })),
  ],
  skin: [
    { id: 'slate', name: 'Slate', price: 0, hex: '#4b4a46', desc: 'Common hide tone.' },
    { id: 'umber', name: 'Umber', price: 0, hex: '#5a4636', desc: 'Warm dark hide.' },
    { id: 'ash', name: 'Ash', price: 300, hex: '#77756d', desc: 'Pale grey hide.' },
    { id: 'moss', name: 'Moss', price: 400, hex: '#4b5a3c', desc: 'Swamp-world clans.' },
    { id: 'ochre', name: 'Ochre', price: 500, hex: '#8a6a3a', desc: 'Desert-world clans.' },
    { id: 'abyss', name: 'Abyss', price: 800, hex: '#26303a', desc: 'Deep-world clans. Rare.' },
    ...[['crimson', 'Crimson', '#6a2a26'], ['jungle', 'Jungle', '#2f4a2a'], ['sand', 'Sandscale', '#a6946a'], ['ivory', 'Ivory', '#c8c2b0'],
      ['charcoal', 'Charcoal', '#25262a'], ['rust', 'Rust', '#7a4026'], ['teal', 'Teal', '#2f5a5a'], ['violet', 'Violet', '#4a3a5a'],
      ['albino', 'Albino', '#e6e0d6'], ['copper', 'Copper', '#8a5a3a'], ['indigo', 'Indigo', '#2e3058'], ['emerald', 'Emerald', '#2a6a4a'],
      ['bone', 'Bone', '#b0a890'], ['ember', 'Ember', '#8a3a1a'], ['frost', 'Frost', '#8aa6b6'], ['golden', 'Golden', '#a68a3a'],
      ['venom', 'Venom', '#4a6a1a'], ['blood', 'Bloodscale', '#4a1418'], ['dusk', 'Dusk', '#5a4a6a'], ['obsidian', 'Obsidian', '#121418']]
      .map(([id, name, hex], i) => ({ id: 's_' + id, name, hex, price: 300 + i * 80, desc: `${name} hide.` })),
  ],
};

ELITE.helmet.push(...ELITE_EXTRA.helmet);
ELITE.harness.push(...ELITE_EXTRA.harness);
ELITE.shoulder.push(...ELITE_EXTRA.shoulder);
ELITE.wrist.push(...ELITE_EXTRA.wrist);
ELITE.legs.push(...ELITE_EXTRA.legs);
ELITE.helmet.push({ id: 'bloodfang', name: 'Bloodfang', price: 3400 }, { id: 'stormcrest', name: 'Stormcrest', price: 3400 });
ELITE.harness.push(
  { id: 'bloodplate', name: 'Bloodplate', price: 3000, desc: 'High-collared plate with glowing slits.' },
  { id: 'tidewall', name: 'Tidewall', price: 3000, desc: 'Layered two-tone plates with cyan seams.' });
ELITE.shoulder.push(
  { id: 'hoodspike', name: 'Hooded Spike', price: 2400, desc: 'Tall pointed pauldron.' },
  { id: 'sweptcrown', name: 'Swept Crown', price: 2600, desc: 'Domed pad with swept blades and glowing trim.' });
ELITE.helmet.forEach((h) => { if (ELITE_HELMET_DESC[h.id]) h.desc = ELITE_HELMET_DESC[h.id]; });

// Ordered menu definition per species. `items` refers to a list above.
export const SPECIES = {
  spartan: {
    label: 'SPARTAN',
    slots: [
      { key: 'pose', label: 'POSE', items: poseItems(SPARTAN_POSES), focus: 'full' },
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
      pose: 'combat', helmet: 'vanguard', visor: 'gold', chest: 'standard', shoulderL: 'standard', shoulderR: 'standard',
      wrist: 'standard', utility: 'pouch', knees: 'standard', finish: 'standard', effect: 'none',
      primary: 'olive', secondary: 'olive', emblemFg: 'chevron', emblemBg: 'shield',
      emblemFgColor: 'white', emblemBgColor: 'charcoal',
    },
  },
  elite: {
    label: 'ELITE',
    slots: [
      { key: 'pose', label: 'POSE', items: poseItems(ELITE_POSES), focus: 'full' },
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
      pose: 'crouch', helmet: 'stalker', harness: 'skirmish', shoulder: 'swept', wrist: 'banded', legs: 'strider',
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
