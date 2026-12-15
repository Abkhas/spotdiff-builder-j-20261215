// Cover-first layout, TWINWICK lesson applied: cream paper, giant
// twin dioramas, one quiet HUD line (found dots, left, points, clock
// bar), hint dots and one sentence. Depth lives on the atlas and
// finale sheets, never as chrome over the hunt.
import {
  FINALE_CHANGES, FINALE_REWARD, FINALE_SUSPECTS, GRAFT, HOUSES,
  PER_HOUSE, STORM, TOTAL_CHANGES, TOTAL_LOOKALIKES, WINGS,
  WRONG_COST_SECONDS, houseName, HOUSES_PER_WING,
} from "./data.js";
import { drawHouse } from "./art.js";
import { leftCount, wingOf } from "./state.js";

const PAPER = "#f7ecd7", INK = "#5a4632", RED = "#c94f38", TAN = "#d9b98a";

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(ctx, s, x, y, size, colour = INK, align = "left", weight = 800) {
  ctx.fillStyle = colour; ctx.font = `${weight} ${size}px system-ui`;
  ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
}
function circ(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function panel(ctx, x, y, w, h, label) {
  ctx.strokeStyle = "#d9b98a"; ctx.lineWidth = 7; rr(ctx, x - 3, y - 3, w + 6, h + 6, 20); ctx.stroke();
  ctx.fillStyle = "#fff6e3"; rr(ctx, x + w / 2 - 52, y - 17, 104, 26, 9); ctx.fill();
  ctx.strokeStyle = TAN; ctx.lineWidth = 2; rr(ctx, x + w / 2 - 52, y - 17, 104, 26, 9); ctx.stroke();
  txt(ctx, label, x + w / 2, y - 3, 15, INK, "center", 900);
}

export function drawGame(ctx, g, view = "cover") {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1024, 640);
  if (view === "atlas") return drawAtlas(ctx, g);
  if (view === "finale") return drawFinale(ctx, g);
  const wing = wingOf(g.house);
  const foundN = g.found.size, left = leftCount(g);

  // one quiet HUD line
  txt(ctx, "TWO GREENHOUSES", 14, 26, 20, RED, "left", 900);
  txt(ctx, `WING ${Math.floor(g.house / HOUSES_PER_WING) + 1} · ${wing.name}`, 228, 18, 14, "#8a7250", "left", 800);
  txt(ctx, houseName(g.house), 228, 38, 17, INK, "left", 800);
  txt(ctx, "FOUND", 470, 26, 19, INK, "left", 800);
  txt(ctx, String(foundN), 548, 26, 24, RED, "left", 900);
  for (let i = 0; i < PER_HOUSE; i++)
    circ(ctx, 586 + i * 15, 26, 5, i < foundN ? "#e8a33c" : "rgba(90,70,50,0.25)");
  txt(ctx, String(left), 786, 26, 24, RED, "left", 900);
  txt(ctx, "LEFT", 812, 26, 18, INK, "left", 800);
  txt(ctx, `${g.score.toLocaleString()} PTS`, 1006, 18, 17, INK, "right", 900);
  // clock bar
  ctx.fillStyle = "#fff6e3"; rr(ctx, 856, 30, 150, 17, 9); ctx.fill();
  ctx.strokeStyle = TAN; ctx.lineWidth = 2; rr(ctx, 856, 30, 150, 17, 9); ctx.stroke();
  ctx.fillStyle = g.timeLeft < 60 ? "#e8a33c" : "#57b58a";
  rr(ctx, 858, 32, 146 * Math.min(1, g.timeLeft / 180), 13, 7); ctx.fill();
  txt(ctx, clock(g.timeLeft), 1000, 39, 13, INK, "right", 900);

  // giant twin dioramas
  const py = 66, ph = 478, pw = 494;
  drawHouse(ctx, 12, py, pw, ph, wing, g.house, false, g.found);
  drawHouse(ctx, 518, py, pw, ph, wing, g.house, true, g.found);
  panel(ctx, 12, py, pw, ph, "MASTER");
  panel(ctx, 518, py, pw, ph, "TWIN");
  if (g.hintRing) {
    ctx.strokeStyle = "#2e6fb7"; ctx.lineWidth = 4; ctx.setLineDash([12, 9]);
    for (const px of [12, 518]) {
      ctx.beginPath();
      ctx.ellipse(px + g.hintRing.x * pw, py + g.hintRing.y * ph,
        g.hintRing.r * pw * 0.62, g.hintRing.r * ph * 0.78, 0, 0, 7);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  if (g.popup) {
    for (const px of [12, 518]) {
      const x = px + g.popup.u * pw, y = py + g.popup.v * ph;
      ctx.fillStyle = "rgba(255,246,227,0.95)"; rr(ctx, x - 34, y - 18, 68, 34, 12); ctx.fill();
      ctx.strokeStyle = "#e8a33c"; ctx.lineWidth = 2.4; rr(ctx, x - 34, y - 18, 68, 34, 12); ctx.stroke();
      txt(ctx, g.popup.text, x, y, 20, "#c96a1b", "center", 900);
    }
  }
  if (g.lastWrong) {
    for (const px of [12, 518]) {
      const x = px + g.lastWrong.u * pw, y = py + g.lastWrong.v * ph;
      ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
      ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13); ctx.stroke();
      txt(ctx, `-${WRONG_COST_SECONDS}s`, x + 34, y - 16, 18, RED, "left", 900);
    }
  }

  // footer: hint dots, one sentence, pause/sound
  ctx.fillStyle = "#fff6e3"; rr(ctx, 12, 566, 132, 40, 12); ctx.fill();
  ctx.strokeStyle = TAN; ctx.lineWidth = 2; rr(ctx, 12, 566, 132, 40, 12); ctx.stroke();
  txt(ctx, "HINT", 28, 587, 16, INK, "left", 900);
  for (let i = 0; i < 3; i++) circ(ctx, 86 + i * 22, 587, 8, i < g.hints ? "#f2c94c" : "rgba(90,70,50,0.2)");
  txt(ctx, g.message, 512, 580, 19, INK, "center", 700);
  txt(ctx, view === "late"
    ? `Storm glass next: ${STORM.perHouse} to find, stars x${STORM.starMult} — or stay sunny. A wrong click costs ${WRONG_COST_SECONDS} seconds.`
    : `Click what differs in either picture · a wrong click costs ${WRONG_COST_SECONDS} seconds · H hint`,
    512, 610, 15, "#8a7250", "center", 700);
  for (const [x, s] of [[946, "❚❚"], [986, "♪"]]) {
    ctx.fillStyle = "#fff6e3"; rr(ctx, x - 17, 566, 34, 40, 10); ctx.fill();
    ctx.strokeStyle = TAN; rr(ctx, x - 17, 566, 34, 40, 10); ctx.stroke();
    txt(ctx, s, x, 587, 15, INK, "center", 900);
  }
}

function drawAtlas(ctx, g) {
  txt(ctx, "THE TWO GREENHOUSES", 512, 42, 40, RED, "center", 900);
  txt(ctx, `Two glasshouses, built to be the same. The twin is a little off. ${HOUSES} houses · ${TOTAL_CHANGES} changed details · ${TOTAL_LOOKALIKES} honest lookalikes`,
    512, 76, 16, INK, "center", 700);
  WINGS.forEach((wing, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 16 + col * 336, y = 96 + row * 218, w = 320, h = 202;
    ctx.fillStyle = "#ecd9ae"; rr(ctx, x, y, w, h, 16); ctx.fill();
    ctx.fillStyle = RED; rr(ctx, x + 14, y + 12, 74, 24, 7); ctx.fill();
    txt(ctx, `WING ${i + 1}`, x + 51, y + 25, 14, "#fff", "center", 900);
    txt(ctx, wing.name, x + 98, y + 25, 21, INK, "left", 900);
    txt(ctx, `${PER_HOUSE} to find`, x + w - 14, y + h - 20, 13, "#8a7250", "right", 800);
    drawHouse(ctx, x + 14, y + 44, w - 28, 118, wing, i * HOUSES_PER_WING, i % 2 === 1, new Set(), true);
    txt(ctx, wing.house, x + 14, y + h - 20, 15, INK, "left", 800);
    txt(ctx, "\u2606 \u2606 \u2606", x + w / 2 + 30, y + h - 20, 16, "#b5793c", "center", 800);
  });
  // the one calm decision, priced, below the wings
  ctx.fillStyle = "#fff6e3"; rr(ctx, 16, 548, 992, 72, 16); ctx.fill();
  ctx.strokeStyle = TAN; ctx.lineWidth = 2; rr(ctx, 16, 548, 992, 72, 16); ctx.stroke();
  txt(ctx, "BETWEEN HOUSES — THE GRAFT:", 32, 572, 15, INK, "left", 900);
  txt(ctx, `BANK +${GRAFT.bank}`, 330, 572, 20, "#2e9e7b", "left", 900);
  txt(ctx, `or CARRY x${GRAFT.carryMult} = ${(GRAFT.bank * GRAFT.carryMult).toLocaleString()} \u2014 lose the ${GRAFT.bank} if beaten`,
    480, 572, 17, RED, "left", 900);
  txt(ctx, `Storm glass instead: ${STORM.perHouse} to find in ${clock(STORM.seconds)}, stars x${STORM.starMult} · wrong click -${WRONG_COST_SECONDS}s · H hint (clock waits) · arrows + Enter pin by keys`,
    36, 600, 15, "#8a7250", "left", 700);
  void g;
}

function drawFinale(ctx, g) {
  const wing = WINGS[5];
  txt(ctx, "THE LAST GLASSHOUSE", 512, 40, 36, RED, "center", 900);
  txt(ctx, `${FINALE_CHANGES} finale lies across the Maple House twins. Name the pruner — right +${FINALE_REWARD.toLocaleString()}, wrong and she walks.`,
    512, 72, 16, INK, "center", 700);
  const py = 96, ph = 360, pw = 494;
  drawHouse(ctx, 12, py, pw, ph, wing, 17, false, g.found);
  drawHouse(ctx, 518, py, pw, ph, wing, 17, true, g.found);
  panel(ctx, 12, py, pw, ph, "MASTER");
  panel(ctx, 518, py, pw, ph, "TWIN");
  FINALE_SUSPECTS.forEach((s, i) => {
    const x = 16 + i * 336, y = 486, w = 320;
    const picked = g.finalePick === i;
    ctx.fillStyle = picked ? "#f6d9c9" : "#fff6e3"; rr(ctx, x, y, w, 86, 16); ctx.fill();
    ctx.strokeStyle = picked ? RED : TAN; ctx.lineWidth = 2.4; rr(ctx, x, y, w, 86, 16); ctx.stroke();
    txt(ctx, s.name, x + w / 2, y + 28, 20, INK, "center", 900);
    txt(ctx, `accuse: -${s.price} if wrong`, x + w / 2, y + 58, 16, RED, "center", 800);
  });
  txt(ctx, g.message, 512, 606, 17, INK, "center", 800);
}
