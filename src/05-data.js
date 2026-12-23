/* ---------- the eight ages ---------- */
const ERAS = [
  { name: 'Age of Stone', short: 'Stone', year: '40,000 BC', font: "'Caesar Dressing'", say: 'Shelter is whatever the mountain gives you.', air: { tint: '#fff8f0', zen: '#3a78c8', k: .1, haze: .0011 } },
  { name: 'Age of Straw', short: 'Straw', year: '7000 BC', font: "'Almendra Display'", say: 'The herds move on. You stay, and plant.', air: { tint: '#fffaf0', zen: '#3a80d0', k: .1, haze: .001 } },
  { name: 'Age of Marble', short: 'Marble', year: '300 BC', font: "'Cinzel'", say: 'Straight roads, clean water, columns to the horizon.', air: { tint: '#fff6e6', zen: '#2a78d0', k: .3, haze: .0009 } },
  { name: 'Age of Castles', short: 'Castles', year: 'AD 1240', font: "'Pirata One'", say: 'Timber leans over the lanes. Bells count the hours.', air: { tint: '#f8f9f8', zen: '#3f76b8', k: .15, haze: .0011 } },
  { name: 'Age of Steam', short: 'Steam', year: 'AD 1880', font: "'Rye'", say: 'Brick, iron and smoke. The city never cools.', air: { tint: '#f8f1e6', zen: '#5f7f9f', k: .3, haze: .0016 } },
  { name: 'Age of Glass', short: 'Glass', year: 'AD 2025', font: "'Oswald'", say: 'Cranes crowd the skyline. Everything goes up.', air: { tint: '#f7faff', zen: '#1f66c8', k: .2, haze: .0008 } },
  { name: 'Age of Orbit', short: 'Orbit', year: 'AD 2190', font: "'Michroma'", say: 'The tallest building no longer ends.', air: { tint: '#f4faff', zen: '#1c50bc', k: .3, haze: .0007 } },
  { name: 'Age of Galaxies', short: 'Galaxies', year: 'AD 9000', font: "'Megrim'", say: 'The city lets go of its planet.', air: { tint: '#e8e0ff', zen: '#1a1060', k: .6, haze: .0006 } },
];
const MUL = [1, 2.2, 4.8, 10.5, 23, 50, 110, 240];
const POP = [8, 20, 60, 180, 700, 2800, 11000, 48000];
const KINDS = {
  home: { label: 'Homes', cost: 18, does: 'Houses people. Workers keep everything running.', names: ['Cave dwelling', 'Straw huts', 'Villa', 'Timber houses', 'Brick terrace', 'Residential tower', 'Arcology', 'Crystal habitat'] },
  food: { label: 'Food', cost: 14, does: 'Feeds your people.', names: ['Forager camp', 'Wheat field', 'Vineyard', 'Windmill', 'Glasshouse', 'Vertical farm', 'Biodomes', 'Star garden'] },
  works: { label: 'Works', cost: 16, does: 'Makes materials for building.', names: ['Flint quarry', 'Kiln yard', 'Bronze foundry', 'Forge and mill', 'Steam factory', 'Construction yard', 'Fusion ring', 'Star forge'] },
  mind: { label: 'Lore', cost: 24, does: 'Gathers lore for discoveries and wonders.', names: ['Painted wall', 'Elder house', 'Library', 'Abbey', 'Observatory', 'Research campus', 'Thinking core', 'Singularity'] },
  trade: { label: 'Trade', cost: 32, does: 'Neighbours within one plot produce 25% more.', names: ['Gathering fire', 'Thatch market', 'Agora', 'Market square', 'Rail station', 'Skyscraper', 'Spaceport', 'Warp gate'] },
  park: { label: 'Commons', cost: 26, does: 'Homes within one plot hold 35% more people.', names: ['Spirit tree', 'Orchard well', 'Fountain court', 'Castle garden', 'Bandstand park', 'Wheel park', 'Sky gardens', 'Floating grove'] },
};
const WONDERS = ['Circle of the Sun', 'The Great Thatch', 'The Great Light', 'The High Cathedral', 'The Iron Spire', 'The Sky Needle', 'The Star Elevator', 'The Galactic Gate'];
const DISC = [
  ['fire', 0, 'Fire', 22, { food: .2 }, 'Food +20%'], ['axe', 0, 'Hand axe', 22, { works: .2 }, 'Materials +20%'],
  ['clay', 1, 'Pottery', 24, { food: .2 }, 'Food +20%'], ['wheel', 1, 'The wheel', 34, { crew: 1 }, 'One more building crew'],
  ['aqua', 2, 'Aqueducts', 28, { home: .2 }, 'Homes hold +20%'], ['philo', 2, 'Philosophy', 30, { mind: .25 }, 'Lore +25%'],
  ['plough', 3, 'Heavy plough', 26, { food: .2 }, 'Food +20%'], ['print', 3, 'Printing', 34, { mind: .25 }, 'Lore +25%'],
  ['engine', 4, 'Steam engine', 32, { works: .25 }, 'Materials +25%'], ['volt', 4, 'Electricity', 38, { crew: 1 }, 'One more building crew'],
  ['chip', 5, 'Microchips', 34, { mind: .3 }, 'Lore +30%'], ['crane', 5, 'Climbing cranes', 38, { crew: 2 }, 'Two more building crews'],
  ['fusion', 6, 'Fusion', 34, { works: .3 }, 'Materials +30%'], ['gene', 6, 'Living walls', 34, { home: .3 }, 'Homes hold +30%'],
  ['loom', 7, 'Dark matter loom', 40, { works: .3, food: .3 }, 'Materials and food +30%'], ['warp', 7, 'Folded space', 40, { mind: .4 }, 'Lore +40%'],
];
