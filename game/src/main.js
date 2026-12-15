// Entry: canvas, clicks on either picture, keys, the clock.
// ?shot=cover|atlas|late|finale&seed=1 renders seeded sheet states.
import { drawGame } from "./render.js";
import { accuse, chooseGraft, chooseStorm, clickAt, newGame, shotState, useHint } from "./state.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
let view = shot || "cover";
let g = shot ? shotState(shot) : newGame(Number(params.get("seed") || 1));
let paused = false;

function draw() { drawGame(ctx, g, view); }
draw();

if (!shot) {
  setInterval(() => {
    if (paused || view !== "cover" || g.done || g.hintRing) return; // clock waits while the ring shows
    g.timeLeft = Math.max(0, g.timeLeft - 1);
    if (g.timeLeft === 0) g.message = "The light went. H for a hint, or R to restart the house.";
    draw();
  }, 1000);
}

canvas.addEventListener("click", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * 1024 / r.width;
  const y = (e.clientY - r.top) * 640 / r.height;
  if (view === "finale" && y > 486 && y < 572) {
    accuse(g, Math.min(2, Math.floor((x - 16) / 336))); draw(); return;
  }
  if (view === "atlas") { view = "cover"; draw(); return; }
  const px = x < 512 ? 12 : 518;
  if (x >= px && x <= px + 494 && y >= 66 && y <= 544) {
    clickAt(g, (x - px) / 494, (y - 66) / 478);
    if (g.done) setTimeout(() => { view = "atlas"; draw(); }, 900);
  }
  draw();
});

addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "h") useHint(g);
  else if (k === "p") paused = !paused;
  else if (k === "m") view = view === "atlas" ? "cover" : "atlas";
  else if (k === "f") view = "finale";
  else if (k === "b" && g.done) { chooseGraft(g, false); view = "cover"; }
  else if (k === "c" && g.done) { chooseGraft(g, true); view = "cover"; }
  else if (k === "s" && g.done) { chooseStorm(g); view = "cover"; }
  else if (k === "r") { const house = g.house, score = g.score; g = newGame(g.seed); g.house = house; g.score = score; view = "cover"; }
  draw();
});
