// Game state: the hunt, the clock, hints, the graft decision and the
// finale accusation. Wrong clicks cost 5 seconds — blind pressing is
// negative-EV because the clock, not a points pool, is what runs out.
import {
  CHANGES, FINALE_REWARD, FINALE_SUSPECTS, GRAFT, HINTS_PER_HOUSE,
  HOUSE_SECONDS, HOUSES, PER_HOUSE, STORM, WINGS, WRONG_COST_SECONDS,
  FIND_POINTS, HOUSES_PER_WING,
} from "./data.js";

export function newGame(seed = 1) {
  return {
    seed, house: 0, found: new Set(), hints: HINTS_PER_HOUSE,
    hintRing: null, score: 0, streak: 0, timeLeft: HOUSE_SECONDS,
    storm: false, graftBank: 0, carried: 0,
    message: "Click what differs in either picture.",
    lastWrong: null, finalePick: null, done: false,
  };
}

export function wingOf(house) { return WINGS[Math.floor(house / HOUSES_PER_WING)]; }
export function leftCount(g) { return PER_HOUSE - g.found.size; }
export function perHouse(g) { return g.storm ? STORM.perHouse : PER_HOUSE; }

// Click in panel-local coordinates. Returns "found" | "wrong" | "done".
export function clickAt(g, u, v) {
  if (g.done) return "done";
  let best = null, bestD = 0.085;
  for (const c of CHANGES) {
    if (g.found.has(c.id)) continue;
    const d = Math.hypot(c.x - u, (c.y - v) * 1.15);
    if (d < bestD) { bestD = d; best = c; }
  }
  if (best) {
    g.found.add(best.id); g.streak++;
    const pts = FIND_POINTS + (g.streak >= 3 ? 25 : 0);
    g.score += pts; g.hintRing = null; g.lastWrong = null;
    g.message = `${best.say} +${pts}`;
    if (g.found.size >= PER_HOUSE) {
      g.message = "House clear. Bank the graft, or carry it doubled?";
      g.done = true;
    }
    return "found";
  }
  g.timeLeft = Math.max(0, g.timeLeft - WRONG_COST_SECONDS);
  g.streak = 0; g.lastWrong = { u, v };
  g.message = `Nothing there. -${WRONG_COST_SECONDS} seconds.`;
  return "wrong";
}

export function useHint(g) {
  if (g.hints <= 0 || g.done) return false;
  const left = CHANGES.filter((c) => !g.found.has(c.id));
  if (!left.length) return false;
  g.hints--;
  const c = left[(g.seed + g.found.size) % left.length];
  g.hintRing = { x: c.x, y: c.y, r: 0.24 };
  g.message = "It is somewhere in the ring. The clock waits while the ring shows.";
  return true;
}

// Between houses: bank +900, or carry x2 into the next house and
// lose the 900 if that house beats you. Storm glass is the other
// priced door: 14 to find in 150s, stars count double.
export function chooseGraft(g, carry) {
  if (carry) { g.carried = GRAFT.bank * GRAFT.carryMult; g.message = `Carried: ${g.carried.toLocaleString()} rides on the next house.`; }
  else { g.score += GRAFT.bank; g.graftBank += GRAFT.bank; g.message = `Banked +${GRAFT.bank}.`; }
  nextHouse(g, false);
}
export function chooseStorm(g) {
  g.message = `Storm glass: ${STORM.perHouse} to find, stars x${STORM.starMult}.`;
  nextHouse(g, true);
}
function nextHouse(g, storm) {
  g.house = Math.min(HOUSES - 1, g.house + 1);
  g.found = new Set(); g.hints = HINTS_PER_HOUSE; g.hintRing = null;
  g.storm = storm; g.done = false; g.streak = 0;
  g.timeLeft = storm ? STORM.seconds : HOUSE_SECONDS;
}

export function accuse(g, i) {
  const s = FINALE_SUSPECTS[i];
  g.finalePick = i;
  if (s.guilty) { g.score += FINALE_REWARD; g.message = `It was ${s.name}. +${FINALE_REWARD.toLocaleString()}`; }
  else { g.score -= s.price; g.message = `Wrong name. -${s.price}, and the pruner walks.`; }
  return s.guilty;
}

// Seeded shot states for the contact sheet: mid-hunt, hint ring in a
// different wing, atlas, finale. Same code paths as play.
export function shotState(view) {
  const g = newGame(1);
  if (view === "cover") {
    g.house = 1; // Citrus Court, Orange House 2/3
    for (const id of ["sign", "can", "fruit", "clock", "flowers", "hat", "finial"]) g.found.add(id);
    g.score = 1175; g.streak = 3; g.timeLeft = 52;
    g.message = "The watering can turned teal. +100";
    g.popup = { u: 0.24, v: 0.64, text: "+100" };
    g.lastWrong = { u: 0.575, v: 0.665 };
  } else if (view === "late") {
    g.house = 7; // Desert Glass, Cactus House 2/3
    for (const id of ["sign", "finial", "fruit", "flowers", "can", "hat", "gauge"]) g.found.add(id);
    g.score = 3425; g.hints = 2; g.timeLeft = 96; g.storm = true;
    g.hintRing = { x: 0.62, y: 0.46, r: 0.30 };
    g.message = "It is somewhere in the ring. The clock waits while the ring shows.";
  } else if (view === "finale") {
    g.house = 17; g.score = 8940;
    for (const id of ["sign", "can", "cat", "clock", "fruit", "hat"]) g.found.add(id);
    g.message = "Sixteen finale lies. Name the pruner — a wrong name costs.";
  }
  return g;
}
