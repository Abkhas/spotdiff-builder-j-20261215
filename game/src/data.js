// THE TWO GREENHOUSES — campaign data. Every count on the sheet is
// computed here from the same tables the game plays with, so the
// headline numbers cannot drift from the shipped hunt.
// Structure lesson applied: calm bright twin dioramas, varied wings,
// one legible loss (-5s), depth kept in the atlas/finale decisions
// instead of chrome crowding the hunt itself.

export const WINGS = [
  { name: "Citrus Court", house: "Orange House", plant: "citrus",
    sky: "#e8f3e2", floor: "#cfe6bd", trim: "#b5793c", accent: "#f08a24",
    leaf: "#3e9b4f", leaf2: "#67b96a", flower: "#ffb84d", sign: "CITRUS", signTwin: "CITRVS" },
  { name: "Orchid Rain", house: "Orchid House", plant: "orchid",
    sky: "#f6e8f2", floor: "#e6cfe0", trim: "#8a5a7a", accent: "#d94f9e",
    leaf: "#2f8f6e", leaf2: "#57b58a", flower: "#ff7ac0", sign: "ORCHIDS", signTwin: "ORCH1DS" },
  { name: "Desert Glass", house: "Cactus House", plant: "cactus",
    sky: "#fdf0d8", floor: "#f2ddae", trim: "#b5793c", accent: "#e4572e",
    leaf: "#2e9e7b", leaf2: "#57b58a", flower: "#ffcf4d", sign: "CACTI", signTwin: "CACT1" },
  { name: "Alpine Cold", house: "Pine House", plant: "pine",
    sky: "#e2eef8", floor: "#d7e6ef", trim: "#5a7a8a", accent: "#2e6fb7",
    leaf: "#2f7a5c", leaf2: "#4d9b78", flower: "#ff8a7a", sign: "ALPINE", signTwin: "ALP1NE" },
  { name: "Fern Grotto", house: "Fern House", plant: "fern",
    sky: "#e0f0e4", floor: "#bfe0c8", trim: "#4a7a5c", accent: "#1f9e8c",
    leaf: "#1f7a4d", leaf2: "#3da36a", flower: "#ffd166", sign: "FERNS", signTwin: "F3RNS" },
  { name: "Bonsai Court", house: "Maple House", plant: "bonsai",
    sky: "#fbe9dd", floor: "#f0d4bd", trim: "#9e4a3a", accent: "#d93a2e",
    leaf: "#4d9b57", leaf2: "#e4572e", flower: "#ffb84d", sign: "BONSAI", signTwin: "BONSA1" },
];

export const HOUSES_PER_WING = 3;
export const HOUSES = WINGS.length * HOUSES_PER_WING;      // 18 houses
export const PER_HOUSE = 12;                               // to find, each
export const FINALE_CHANGES = 16;
export const TOTAL_CHANGES = HOUSES * PER_HOUSE + FINALE_CHANGES; // 232
export const LOOKALIKES_PER_HOUSE = 8;
export const TOTAL_LOOKALIKES = HOUSES * LOOKALIKES_PER_HOUSE;    // 144

// The 12 quiet changes in every house — same object, one detail off,
// hidden in plain sight among the lookalikes. Anchor = click target
// in panel-local 0..1 coordinates (either picture works).
export const CHANGES = [
  { id: "sign",     cls: "sign letter",    x: 0.50, y: 0.20, say: "A letter of the house sign changed." },
  { id: "finial",   cls: "roof finial",    x: 0.50, y: 0.10, say: "The roof finial changed colour." },
  { id: "can",      cls: "watering can",   x: 0.24, y: 0.72, say: "The watering can turned teal." },
  { id: "cat",      cls: "cat",            x: 0.78, y: 0.66, say: "The cat slipped away." },
  { id: "fruit",    cls: "tree fruit",     x: 0.50, y: 0.42, say: "The tree fruit changed colour." },
  { id: "clock",    cls: "wall clock",     x: 0.16, y: 0.34, say: "The wall clock gained an hour." },
  { id: "butterfly",cls: "butterfly",      x: 0.68, y: 0.30, say: "A butterfly arrived." },
  { id: "fountain", cls: "fountain jet",   x: 0.50, y: 0.78, say: "The fountain stopped." },
  { id: "ladder",   cls: "ladder side",    x: 0.84, y: 0.46, say: "The ladder moved sides." },
  { id: "flowers",  cls: "bench flowers",  x: 0.30, y: 0.58, say: "One bench of flowers changed colour." },
  { id: "gauge",    cls: "thermometer",    x: 0.86, y: 0.30, say: "The thermometer climbed five degrees." },
  { id: "hat",      cls: "gardener hat",   x: 0.36, y: 0.80, say: "The gardener's hat changed colour." },
];
export const CLASSES = [
  ...CHANGES.map((c) => c.cls),
  "pot count", "bunting flag", "door state", "crate label",
  "tool handle", "window pane", "path stone", "bird on roof",
]; // 20 change classes across houses + finale

// One legible loss, priced in the open: wrong click -5 seconds and
// the streak breaks. Hints ring a region and the clock waits.
export const WRONG_COST_SECONDS = 5;
export const FIND_POINTS = 100;
export const HINTS_PER_HOUSE = 3;
export const HOUSE_SECONDS = 180;

// Between houses, one calm decision (atlas, not hunt chrome):
export const GRAFT = { bank: 900, carryMult: 2 }; // bank +900 or carry x2 = 1,800 or lose the 900
// Or take the next house under storm glass: more to find, stars double.
export const STORM = { perHouse: 14, starMult: 2, seconds: 150 };

export const FINALE_SUSPECTS = [
  { name: "Head Gardener Wren", price: 900, guilty: true },
  { name: "Glasswright Tomas", price: 600, guilty: false },
  { name: "The Cat", price: 300, guilty: false },
];
export const FINALE_REWARD = 2400;

export function houseName(index) {
  const wing = WINGS[Math.floor(index / HOUSES_PER_WING)];
  return `${wing.house} ${index % HOUSES_PER_WING + 1}/${HOUSES_PER_WING}`;
}
