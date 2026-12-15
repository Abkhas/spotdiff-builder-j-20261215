// Bright isometric glasshouse dioramas, drawn fresh per wing.
// Master and twin share every object; the twin quietly changes the
// 12 details in data.js. Big soft shapes, cream paper, no clutter —
// the hunt itself is the picture.
import { CHANGES } from "./data.js";

const INK = "#5a4632";

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
}
function circ(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function poly(ctx, pts, fill) {
  ctx.fillStyle = fill; ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, colour, w) {
  ctx.strokeStyle = colour; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function txt(ctx, s, x, y, size, colour = INK, weight = 800) {
  ctx.fillStyle = colour; ctx.font = `${weight} ${size}px system-ui`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
}

// deterministic jitter so houses in a wing are cousins, not clones
function rng(seed) {
  let s = seed * 2654435761 % 4294967296;
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

function plant(ctx, x, y, s, wing, kind, flowerColour) {
  // pot
  poly(ctx, [[x - 9 * s, y], [x + 9 * s, y], [x + 6 * s, y + 13 * s], [x - 6 * s, y + 13 * s]], "#c96f4a");
  ctx.fillStyle = "#a8552f"; ctx.fillRect(x - 10 * s, y - 4 * s, 20 * s, 5 * s);
  if (kind === "cactus") {
    ctx.fillStyle = wing.leaf; rr(ctx, x - 6 * s, y - 34 * s, 12 * s, 32 * s, 6 * s); ctx.fill();
    rr(ctx, x - 15 * s, y - 24 * s, 8 * s, 14 * s, 4 * s); ctx.fill();
    rr(ctx, x + 8 * s, y - 28 * s, 8 * s, 16 * s, 4 * s); ctx.fill();
    circ(ctx, x, y - 36 * s, 5 * s, flowerColour);
  } else if (kind === "pine") {
    poly(ctx, [[x, y - 44 * s], [x - 14 * s, y - 14 * s], [x + 14 * s, y - 14 * s]], wing.leaf);
    poly(ctx, [[x, y - 34 * s], [x - 17 * s, y - 4 * s], [x + 17 * s, y - 4 * s]], wing.leaf2);
  } else if (kind === "orchid") {
    line(ctx, x, y - 2 * s, x + 3 * s, y - 34 * s, wing.leaf, 3 * s);
    for (let i = 0; i < 4; i++) circ(ctx, x + 3 * s + (i % 2 ? 6 : -5) * s, y - (24 + i * 5) * s, 5.5 * s, flowerColour);
    circ(ctx, x - 8 * s, y - 6 * s, 7 * s, wing.leaf2); circ(ctx, x + 8 * s, y - 6 * s, 7 * s, wing.leaf);
  } else if (kind === "fern") {
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = i % 2 ? wing.leaf : wing.leaf2; ctx.lineWidth = 3.4 * s;
      ctx.beginPath(); ctx.moveTo(x, y - 2 * s);
      ctx.quadraticCurveTo(x + i * 7 * s, y - 26 * s, x + i * 13 * s, y - 12 * s); ctx.stroke();
    }
  } else if (kind === "bonsai") {
    line(ctx, x, y, x - 4 * s, y - 18 * s, "#7a4a2e", 5 * s);
    line(ctx, x - 4 * s, y - 18 * s, x + 9 * s, y - 26 * s, "#7a4a2e", 3.4 * s);
    circ(ctx, x - 9 * s, y - 24 * s, 10 * s, wing.leaf);
    circ(ctx, x + 10 * s, y - 30 * s, 9 * s, wing.leaf2);
    circ(ctx, x + 1 * s, y - 36 * s, 8 * s, wing.leaf);
  } else { // citrus / round leafy
    circ(ctx, x - 8 * s, y - 18 * s, 10 * s, wing.leaf);
    circ(ctx, x + 8 * s, y - 18 * s, 10 * s, wing.leaf2);
    circ(ctx, x, y - 27 * s, 11 * s, wing.leaf);
    circ(ctx, x - 6 * s, y - 22 * s, 3.4 * s, flowerColour);
    circ(ctx, x + 7 * s, y - 15 * s, 3.4 * s, flowerColour);
  }
}

function gardener(ctx, x, y, s, hat, shirt) {
  line(ctx, x - 4 * s, y + 16 * s, x - 5 * s, y + 30 * s, "#4a5a7a", 6 * s);
  line(ctx, x + 4 * s, y + 16 * s, x + 6 * s, y + 30 * s, "#4a5a7a", 6 * s);
  ctx.fillStyle = shirt; rr(ctx, x - 10 * s, y - 2 * s, 20 * s, 20 * s, 7 * s); ctx.fill();
  circ(ctx, x, y - 12 * s, 10 * s, "#f2c49b");
  ctx.fillStyle = hat; ctx.beginPath(); ctx.ellipse(x, y - 19 * s, 15 * s, 5 * s, 0, 0, 7); ctx.fill();
  rr(ctx, x - 8 * s, y - 27 * s, 16 * s, 9 * s, 4 * s); ctx.fill();
  circ(ctx, x - 3.5 * s, y - 12 * s, 1.4 * s, INK); circ(ctx, x + 3.5 * s, y - 12 * s, 1.4 * s, INK);
}

function cat(ctx, x, y, s) {
  ctx.fillStyle = "#8a8f98"; ctx.beginPath(); ctx.ellipse(x, y, 15 * s, 9 * s, 0, 0, 7); ctx.fill();
  circ(ctx, x + 13 * s, y - 6 * s, 8 * s, "#8a8f98");
  poly(ctx, [[x + 7 * s, y - 12 * s], [x + 9 * s, y - 19 * s], [x + 12 * s, y - 12 * s]], "#8a8f98");
  poly(ctx, [[x + 14 * s, y - 13 * s], [x + 17 * s, y - 19 * s], [x + 19 * s, y - 12 * s]], "#8a8f98");
  ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = 4 * s;
  ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.quadraticCurveTo(x - 24 * s, y - 8 * s, x - 20 * s, y - 16 * s); ctx.stroke();
  circ(ctx, x + 15 * s, y - 6 * s, 1.4 * s, INK);
}

// Draw one house panel. twin=false master, twin=true the 12 changes.
// found: Set of change ids already ringed. mini: atlas thumbnail.
export function drawHouse(ctx, px, py, pw, ph, wing, houseIndex, twin, found = new Set(), mini = false) {
  const X = (u) => px + u * pw, Y = (v) => py + v * ph, S = pw / 494;
  const rand = rng(houseIndex + 3);
  // paper + faint grid
  ctx.fillStyle = wing.sky; rr(ctx, px, py, pw, ph, 16); ctx.fill();
  ctx.save(); rr(ctx, px, py, pw, ph, 16); ctx.clip();
  ctx.strokeStyle = "rgba(120,140,160,0.16)"; ctx.lineWidth = 1;
  for (let i = 1; i < 10; i++) {
    line(ctx, X(i / 10), py, X(i / 10), py + ph, "rgba(120,140,160,0.16)", 1);
    line(ctx, px, Y(i / 10), px + pw, Y(i / 10), "rgba(120,140,160,0.16)", 1);
  }
  // iso platform
  poly(ctx, [[X(0.06), Y(0.80)], [X(0.50), Y(0.97)], [X(0.94), Y(0.80)], [X(0.94), Y(0.74)], [X(0.50), Y(0.91)], [X(0.06), Y(0.74)]], "#d9b98a");
  poly(ctx, [[X(0.06), Y(0.74)], [X(0.50), Y(0.91)], [X(0.94), Y(0.74)], [X(0.50), Y(0.57)]], wing.floor);
  // glasshouse back wall + pitched glass roof
  poly(ctx, [[X(0.16), Y(0.66)], [X(0.16), Y(0.30)], [X(0.50), Y(0.14)], [X(0.84), Y(0.30)], [X(0.84), Y(0.66)]], "rgba(255,255,255,0.55)");
  ctx.strokeStyle = wing.trim; ctx.lineWidth = 5 * S;
  ctx.beginPath();
  ctx.moveTo(X(0.16), Y(0.66)); ctx.lineTo(X(0.16), Y(0.30)); ctx.lineTo(X(0.50), Y(0.14));
  ctx.lineTo(X(0.84), Y(0.30)); ctx.lineTo(X(0.84), Y(0.66)); ctx.stroke();
  ctx.lineWidth = 2.4 * S; ctx.strokeStyle = "rgba(140,110,70,0.55)";
  for (const u of [0.30, 0.42, 0.58, 0.70]) line(ctx, X(u), Y(0.66), X(u), Y(u < 0.5 ? 0.30 - (u - 0.16) * 0.47 : 0.14 + (u - 0.50) * 0.47), "rgba(140,110,70,0.55)", 2.4 * S);
  line(ctx, X(0.16), Y(0.48), X(0.84), Y(0.48), "rgba(140,110,70,0.45)", 2.4 * S);
  // roof finial (change)
  circ(ctx, X(0.50), Y(0.115), 11 * S, twin ? "#d93a2e" : "#f2b63c");
  line(ctx, X(0.50), Y(0.14), X(0.50), Y(0.125), wing.trim, 4 * S);
  // bird on roof (lookalike, both)
  circ(ctx, X(0.66), Y(0.205), 7 * S, "#5a8ac9"); circ(ctx, X(0.685), Y(0.19), 5 * S, "#7aa8dd");
  poly(ctx, [[X(0.70), Y(0.19)], [X(0.725), Y(0.195)], [X(0.70), Y(0.205)]], "#f2b63c");
  // sign (change: one letter)
  ctx.fillStyle = "#fff6e3"; rr(ctx, X(0.38), Y(0.175), pw * 0.24, ph * 0.062, 8 * S); ctx.fill();
  ctx.strokeStyle = wing.trim; ctx.lineWidth = 2.6 * S; rr(ctx, X(0.38), Y(0.175), pw * 0.24, ph * 0.062, 8 * S); ctx.stroke();
  if (!mini) txt(ctx, twin ? wing.signTwin : wing.sign, X(0.50), Y(0.207), 21 * S, "#b5452e", 900);
  // bunting under roof line
  for (let i = 0; i < 7; i++) {
    const u = 0.22 + i * 0.093, v = 0.315 + Math.sin(i / 6 * Math.PI) * 0.018;
    poly(ctx, [[X(u), Y(v)], [X(u + 0.045), Y(v)], [X(u + 0.022), Y(v + 0.045)]],
      ["#e4572e", "#f2b63c", "#2e9e7b", "#5a8ac9"][i % 4]);
  }
  // wall clock (change: +1 hour)
  circ(ctx, X(0.16), Y(0.34), 21 * S, "#fff6e3");
  ctx.strokeStyle = wing.trim; ctx.lineWidth = 3.4 * S;
  ctx.beginPath(); ctx.arc(X(0.16), Y(0.34), 21 * S, 0, 7); ctx.stroke();
  line(ctx, X(0.16), Y(0.34), X(0.16) + (twin ? 4 : -9) * S, Y(0.34) - 11 * S, INK, 3.4 * S);
  line(ctx, X(0.16), Y(0.34), X(0.16) + 13 * S, Y(0.34) + 4 * S, INK, 3 * S);
  // thermometer (change: 24 -> 29)
  ctx.fillStyle = "#fff6e3"; rr(ctx, X(0.825), Y(0.24), 34 * S, 62 * S, 9 * S); ctx.fill();
  ctx.strokeStyle = wing.trim; ctx.lineWidth = 2.6 * S; rr(ctx, X(0.825), Y(0.24), 34 * S, 62 * S, 9 * S); ctx.stroke();
  if (!mini) txt(ctx, twin ? "29°" : "24°", X(0.86), Y(0.285), 19 * S, "#d93a2e", 900);
  ctx.fillStyle = "#e4572e"; rr(ctx, X(0.852), Y(twin ? 0.315 : 0.335), 8 * S, (twin ? 30 : 20) * S, 4 * S); ctx.fill();
  // butterfly (change: arrives in twin)
  if (twin) {
    circ(ctx, X(0.665), Y(0.30), 9 * S, "#b57edc"); circ(ctx, X(0.695), Y(0.30), 9 * S, "#d9a7f0");
    line(ctx, X(0.68), Y(0.285), X(0.68), Y(0.32), INK, 3.4 * S);
  }
  // ladder (change: side)
  const lx = twin ? 0.76 : 0.845;
  line(ctx, X(lx), Y(0.58), X(lx + 0.035), Y(0.34), "#c98a4a", 5 * S);
  line(ctx, X(lx + 0.055), Y(0.58), X(lx + 0.09), Y(0.34), "#c98a4a", 5 * S);
  for (let i = 0; i < 4; i++) {
    const v = 0.40 + i * 0.055;
    line(ctx, X(lx + 0.028 - i * 0.008), Y(v), X(lx + 0.083 - i * 0.008), Y(v), "#c98a4a", 4 * S);
  }
  // sun + clouds outside the glass, hanging baskets inside (lookalikes)
  circ(ctx, X(0.085), Y(0.13), 20 * S, "#ffd94d");
  for (const [u, v] of [[0.90, 0.12], [0.13, 0.22]]) {
    circ(ctx, X(u), Y(v), 14 * S, "rgba(255,255,255,0.9)");
    circ(ctx, X(u + 0.035), Y(v + 0.008), 11 * S, "rgba(255,255,255,0.9)");
  }
  for (const u of [0.27, 0.73]) {
    line(ctx, X(u), Y(0.27), X(u), Y(0.33), "#8a5a2e", 2.6 * S);
    poly(ctx, [[X(u - 0.035), Y(0.33)], [X(u + 0.035), Y(0.33)], [X(u + 0.022), Y(0.375)], [X(u - 0.022), Y(0.375)]], "#c96f4a");
    circ(ctx, X(u - 0.02), Y(0.325), 10 * S, wing.leaf2);
    circ(ctx, X(u + 0.02), Y(0.325), 10 * S, wing.leaf);
    circ(ctx, X(u), Y(0.31), 7 * S, wing.flower);
  }
  // back plant rows flanking the centrepiece (lookalikes, depth)
  for (const bx of [0.20, 0.70]) {
    poly(ctx, [[X(bx), Y(0.545)], [X(bx + 0.13), Y(0.545)], [X(bx + 0.15), Y(0.52)], [X(bx + 0.02), Y(0.52)]], "#a86a34");
    for (let i = 0; i < 3; i++)
      plant(ctx, X(bx + 0.03 + i * 0.045), Y(0.515), 0.66 * S, wing, wing.plant, wing.flower);
  }
  // central tree, a different silhouette per wing (change: fruit colour)
  const fruit = twin ? "#ffd94d" : wing.accent;
  if (wing.plant === "cactus") {
    ctx.fillStyle = wing.leaf; rr(ctx, X(0.475), Y(0.30), 26 * S, 150 * S, 13 * S); ctx.fill();
    rr(ctx, X(0.415), Y(0.38), 20 * S, 62 * S, 10 * S); ctx.fill();
    rr(ctx, X(0.545), Y(0.35), 20 * S, 74 * S, 10 * S); ctx.fill();
    for (const [u, v] of [[0.50, 0.29], [0.435, 0.37], [0.565, 0.34], [0.50, 0.42]])
      circ(ctx, X(u), Y(v), 8 * S, fruit);
  } else if (wing.plant === "pine") {
    line(ctx, X(0.50), Y(0.62), X(0.50), Y(0.52), "#7a4a2e", 10 * S);
    poly(ctx, [[X(0.50), Y(0.26)], [X(0.42), Y(0.44)], [X(0.58), Y(0.44)]], wing.leaf);
    poly(ctx, [[X(0.50), Y(0.36)], [X(0.40), Y(0.56)], [X(0.60), Y(0.56)]], wing.leaf2);
    for (const [u, v] of [[0.47, 0.42], [0.53, 0.38], [0.50, 0.50], [0.44, 0.52], [0.56, 0.50]])
      circ(ctx, X(u), Y(v), 7 * S, fruit);
  } else if (wing.plant === "bonsai") {
    line(ctx, X(0.50), Y(0.62), X(0.47), Y(0.47), "#7a4a2e", 13 * S);
    line(ctx, X(0.47), Y(0.47), X(0.56), Y(0.40), "#7a4a2e", 8 * S);
    circ(ctx, X(0.42), Y(0.40), 34 * S, wing.leaf);
    circ(ctx, X(0.58), Y(0.36), 32 * S, wing.leaf2);
    circ(ctx, X(0.50), Y(0.30), 30 * S, wing.leaf);
    for (const [u, v] of [[0.44, 0.40], [0.52, 0.33], [0.57, 0.42], [0.47, 0.47]])
      circ(ctx, X(u), Y(v), 7 * S, fruit);
  } else {
    line(ctx, X(0.50), Y(0.62), X(0.50), Y(0.46), "#7a4a2e", 10 * S);
    circ(ctx, X(0.44), Y(0.42), 42 * S, wing.leaf);
    circ(ctx, X(0.56), Y(0.42), 42 * S, wing.leaf2);
    circ(ctx, X(0.50), Y(0.345), 44 * S, wing.leaf);
    for (const [u, v] of [[0.44, 0.40], [0.52, 0.35], [0.57, 0.44], [0.47, 0.47], [0.55, 0.38]])
      circ(ctx, X(u), Y(v), 7.5 * S, fruit);
  }
  // flower beds + path stones filling the front corners (lookalikes)
  for (const [bx, by] of [[0.10, 0.78], [0.80, 0.78]]) {
    ctx.fillStyle = "#a86a34"; ctx.beginPath();
    ctx.ellipse(X(bx + 0.05), Y(by + 0.03), 46 * S, 15 * S, 0, 0, 7); ctx.fill();
    for (let i = 0; i < 6; i++)
      circ(ctx, X(bx + 0.01 + (i % 3) * 0.04), Y(by + Math.floor(i / 3) * 0.035),
        7 * S, [wing.flower, wing.accent, "#fff6e3"][i % 3]);
  }
  for (const [u, v] of [[0.42, 0.86], [0.50, 0.885], [0.58, 0.86]]) {
    ctx.fillStyle = "#e8dcc4"; ctx.beginPath();
    ctx.ellipse(X(u), Y(v), 22 * S, 8 * S, 0, 0, 7); ctx.fill();
  }
  // benches with pots: left bench flowers change colour, right is a lookalike
  for (const [bx, by, changed] of [[0.17, 0.60, true], [0.66, 0.60, false]]) {
    poly(ctx, [[X(bx), Y(by + 0.055)], [X(bx + 0.20), Y(by + 0.055)], [X(bx + 0.23), Y(by + 0.02)], [X(bx + 0.03), Y(by + 0.02)]], "#b5793c");
    line(ctx, X(bx + 0.02), Y(by + 0.055), X(bx + 0.02), Y(by + 0.10), "#8a5a2e", 5 * S);
    line(ctx, X(bx + 0.19), Y(by + 0.055), X(bx + 0.19), Y(by + 0.10), "#8a5a2e", 5 * S);
    for (let i = 0; i < 3; i++) {
      const fc = changed && twin ? "#b57edc" : wing.flower;
      plant(ctx, X(bx + 0.045 + i * 0.065), Y(by + 0.015), 0.92 * S, wing, wing.plant, fc);
    }
  }
  // cat on right bench end (change: gone in twin) + cushion stays
  ctx.fillStyle = "#e88aa0"; rr(ctx, X(0.735), Y(0.645), 52 * S, 13 * S, 6 * S); ctx.fill();
  if (!twin) cat(ctx, X(0.78), Y(0.635), 1.05 * S);
  // lookalike pots along the front edge (8 honest twins)
  for (let i = 0; i < 8; i++) {
    const u = 0.13 + i * 0.105, v = 0.845 - Math.abs(i - 3.5) * 0.012;
    if (i === 3 || i === 4) continue; // fountain gap
    plant(ctx, X(u), Y(v), 0.72 * S, wing, i % 2 ? "fern" : wing.plant, wing.flower);
  }
  // fountain (change: jet stops)
  ctx.fillStyle = "#9fd4e8"; ctx.beginPath(); ctx.ellipse(X(0.50), Y(0.80), 52 * S, 17 * S, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#6aa8c9"; ctx.lineWidth = 4 * S;
  ctx.beginPath(); ctx.ellipse(X(0.50), Y(0.80), 52 * S, 17 * S, 0, 0, 7); ctx.stroke();
  circ(ctx, X(0.50), Y(0.775), 10 * S, "#6aa8c9");
  if (!twin) {
    ctx.strokeStyle = "#5ab6dd"; ctx.lineWidth = 4.4 * S;
    for (const dx of [-26, 0, 26]) {
      ctx.beginPath(); ctx.moveTo(X(0.50), Y(0.765));
      ctx.quadraticCurveTo(X(0.50) + dx * 0.6 * S, Y(0.70), X(0.50) + dx * S, Y(0.79)); ctx.stroke();
    }
  }
  // watering can (change: red -> teal)
  const can = twin ? "#1f9e8c" : "#e4572e";
  ctx.fillStyle = can; rr(ctx, X(0.205), Y(0.695), 40 * S, 30 * S, 8 * S); ctx.fill();
  poly(ctx, [[X(0.205), Y(0.71)], [X(0.16), Y(0.665)], [X(0.175), Y(0.65)], [X(0.215), Y(0.69)]], can);
  ctx.strokeStyle = can; ctx.lineWidth = 5 * S;
  ctx.beginPath(); ctx.arc(X(0.255), Y(0.70), 13 * S, -1.2, 1.2); ctx.stroke();
  // gardeners: left hat changes, right is a lookalike
  gardener(ctx, X(0.36), Y(0.765), 1.15 * S, twin ? "#d94f9e" : "#f2b63c", "#2e9e7b");
  gardener(ctx, X(0.65), Y(0.765), 1.15 * S, "#5a8ac9", "#e88a4a");
  // crates + tools (lookalikes)
  ctx.fillStyle = "#c98a4a"; rr(ctx, X(0.10), Y(0.70), 42 * S, 34 * S, 4 * S); ctx.fill();
  line(ctx, X(0.10), Y(0.735), X(0.185), Y(0.735), "#a86a34", 3.4 * S);
  if (!mini) txt(ctx, "SEEDS", X(0.142), Y(0.718), 12 * S, "#7a4a2e", 900);
  line(ctx, X(0.90), Y(0.72), X(0.93), Y(0.82), "#8a5a2e", 5 * S);
  poly(ctx, [[X(0.915), Y(0.815)], [X(0.945), Y(0.815)], [X(0.93), Y(0.855)]], "#9aa4ae");
  // --- density pass: shelves, props, animals, string lights ---
  // wall shelves with jars and pots, both sides (lookalikes)
  for (const sx of [0.185, 0.745]) {
    for (let r = 0; r < 2; r++) {
      const sy = 0.40 + r * 0.085;
      ctx.fillStyle = "#b5793c"; rr(ctx, X(sx), Y(sy + 0.035), 62 * S, 7 * S, 3 * S); ctx.fill();
      for (let i = 0; i < 4; i++) {
        const jx = X(sx + 0.012 + i * 0.032);
        if ((i + r) % 2) { plant(ctx, jx, Y(sy + 0.03), 0.42 * S, wing, wing.plant, wing.flower); }
        else {
          ctx.fillStyle = ["#e88aa0", "#9fd4e8", "#ffd94d", "#b5d99c"][(i + r * 2) % 4];
          rr(ctx, jx - 8 * S, Y(sy) + 2 * S, 16 * S, 26 * S, 5 * S); ctx.fill();
          ctx.fillStyle = "#8a5a2e"; rr(ctx, jx - 8 * S, Y(sy) - 3 * S, 16 * S, 7 * S, 3 * S); ctx.fill();
        }
      }
    }
  }
  // string lights under the roof ridge
  for (let i = 0; i < 9; i++) {
    const u = 0.20 + i * 0.075, v = 0.255 + Math.sin(i / 8 * Math.PI) * 0.02;
    line(ctx, X(u), Y(v - 0.02), X(u), Y(v), "#8a7250", 1.8 * S);
    circ(ctx, X(u), Y(v + 0.012), 5.5 * S, ["#ffd94d", "#ff9e7a", "#9fd4e8"][i % 3]);
  }
  // floor props: wheelbarrow, sacks, buckets, stool, hose coil
  poly(ctx, [[X(0.085), Y(0.735)], [X(0.155), Y(0.735)], [X(0.14), Y(0.775)], [X(0.10), Y(0.775)]], "#2e9e7b");
  circ(ctx, X(0.12), Y(0.79), 9 * S, "#5a4632");
  line(ctx, X(0.15), Y(0.75), X(0.185), Y(0.72), "#8a5a2e", 4 * S);
  circ(ctx, X(0.115), Y(0.73), 11 * S, wing.leaf2); circ(ctx, X(0.14), Y(0.725), 9 * S, wing.flower);
  for (const [u, c] of [[0.885, "#e88a4a"], [0.915, "#5a8ac9"]]) {
    poly(ctx, [[X(u - 0.02), Y(0.75)], [X(u + 0.02), Y(0.75)], [X(u + 0.015), Y(0.79)], [X(u - 0.015), Y(0.79)]], c);
  }
  ctx.fillStyle = "#d9b98a"; rr(ctx, X(0.565), Y(0.72), 34 * S, 9 * S, 4 * S); ctx.fill();
  line(ctx, X(0.575), Y(0.735), X(0.57), Y(0.775), "#b5793c", 5 * S);
  line(ctx, X(0.615), Y(0.735), X(0.62), Y(0.775), "#b5793c", 5 * S);
  ctx.strokeStyle = "#2e9e7b"; ctx.lineWidth = 5 * S;
  ctx.beginPath(); ctx.arc(X(0.455), Y(0.815), 15 * S, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(X(0.455), Y(0.815), 8 * S, 0, 7); ctx.stroke();
  // dog + third small gardener + shrubs in the corners
  ctx.fillStyle = "#c98a4a"; ctx.beginPath(); ctx.ellipse(X(0.70), Y(0.845), 17 * S, 10 * S, 0, 0, 7); ctx.fill();
  circ(ctx, X(0.735), Y(0.83), 9 * S, "#c98a4a");
  poly(ctx, [[X(0.73), Y(0.822)], [X(0.738), Y(0.80)], [X(0.745), Y(0.825)]], "#a86a34");
  line(ctx, X(0.685), Y(0.85), X(0.68), Y(0.875), "#a86a34", 4.5 * S);
  line(ctx, X(0.715), Y(0.85), X(0.72), Y(0.875), "#a86a34", 4.5 * S);
  ctx.strokeStyle = "#c98a4a"; ctx.lineWidth = 4 * S;
  ctx.beginPath(); ctx.moveTo(X(0.665), Y(0.84)); ctx.quadraticCurveTo(X(0.64), Y(0.82), X(0.645), Y(0.80)); ctx.stroke();
  circ(ctx, X(0.738), Y(0.83), 1.6 * S, INK);
  gardener(ctx, X(0.255), Y(0.83), 0.78 * S, "#e4572e", "#5a8ac9");
  for (const u of [0.075, 0.925]) {
    circ(ctx, X(u), Y(0.68), 20 * S, wing.leaf);
    circ(ctx, X(u + (u < 0.5 ? 0.03 : -0.03)), Y(0.655), 15 * S, wing.leaf2);
    circ(ctx, X(u), Y(0.66), 5 * S, wing.flower);
    circ(ctx, X(u + 0.015), Y(0.695), 4.5 * S, wing.accent);
  }
  // distant rooftops + trees outside the glass
  for (const [u, c] of [[0.045, "#e8a33c"], [0.925, "#d94f9e"]]) {
    poly(ctx, [[X(u - 0.035), Y(0.30)], [X(u), Y(0.255)], [X(u + 0.035), Y(0.30)]], c);
    ctx.fillStyle = "#fff6e3"; rr(ctx, X(u - 0.028), Y(0.30), 28 * S, 30 * S, 3 * S); ctx.fill();
  }
  void rand;
  // found rings, numbered, on both pictures
  let n = 0;
  for (const c of CHANGES) {
    if (!found.has(c.id)) continue;
    n++;
    ctx.strokeStyle = "#f2a71b"; ctx.lineWidth = 4.6 * S;
    ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), 23 * S, 0, 7); ctx.stroke();
    circ(ctx, X(c.x) + 20 * S, Y(c.y) - 20 * S, 11 * S, "#e4572e");
    if (!mini) txt(ctx, String(n), X(c.x) + 20 * S, Y(c.y) - 19 * S, 14 * S, "#fff", 900);
  }
  ctx.restore();
}
