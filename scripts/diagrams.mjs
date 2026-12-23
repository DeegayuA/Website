// Draws the portfolio diagrams and saves them as 1600x900 WebP, each one twice:
// <name>.webp for the dark theme and <name>-light.webp for the light theme.
// Run from the repo root: node scripts/diagrams.mjs   (needs internet once, for the Kanit font)
// Only some of them: node scripts/diagrams.mjs energy-meter projecthub
// It stops with an error if any text is too small, outside the margin or overlapping other text.
import { chromium } from "playwright";
import sharp from "sharp";

const OUT = process.env.OUT || "public/images/themed"; // OUT=/some/folder for a test run
const M = 60; // margin
const MIN = 26; // smallest text, still readable at 700 px wide
const DARK = {
  bg: "#0C0C0C", ink: "#E6EDF3", soft: "#AAB4BF", line: "#66717D",
  red: "#FF6B5E", yellow: "#F2BD42", blue: "#6AA6FF", go: "#4BD3A0",
  tint: 0.3, // opacity of the green fill behind a green label
};
// On white: ink, soft, red, blue and go carry text (4.5 to 1 or more), line and yellow only lines and shapes (3 to 1 or more)
const LIGHT = {
  bg: "#FFFFFF", ink: "#1A1D22", soft: "#5A626C", line: "#7A8591",
  red: "#C8372D", yellow: "#BA8200", blue: "#2A63C4", go: "#0A7652",
  tint: 0.12,
};
const C = {}; // the palette in use, filled before each drawing

// --- pieces -----------------------------------------------------------------
const text = (x, y, s, { size = 28, fill = C.ink, at = "middle" } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${at}">${s}</text>`;
const soft = (x, y, s, o = {}) => text(x, y, s, { fill: C.soft, ...o });
const path = (d, color = C.ink, w = 3, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" ${extra}/>`;
const dot = (x, y, r = 6, color = C.ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const ring = (x, y, r, color = C.ink, w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.bg}" stroke="${color}" stroke-width="${w}"/>`;
const box = (x, y, w, h, color = C.ink, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${color}" stroke-width="3" ${extra}/>`;
const title = (s) => text(M, 110, s, { size: 44, at: "start" });
const foot = (s) => soft(M, 826, s, { size: 30, at: "start" });

// Arrow head at (x, y) pointing right, left, up or down
const head = (x, y, dir, color) => {
  const a = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return path("M-13 -10 L0 0 L-13 10", color, 3.5, `transform="translate(${x} ${y}) rotate(${a})"`);
};
const data = (d, x, y, dir) => path(d, C.blue, 3.5, 'stroke-dasharray="9 9"') + head(x, y, dir, C.blue);
const energy = (d) => path(d, C.line, 3) + path(d, C.go, 5, 'stroke-dasharray="9 11"');
const bus = (x1, x2, y) =>
  [C.red, C.yellow, C.blue].map((c, i) => path(`M${x1} ${y - 10 + i * 10} H${x2}`, c, 6)).join("");

const solar = (x, y) =>
  path(`M${x - 34} ${y + 23} L${x - 22} ${y - 23} H${x + 34} L${x + 22} ${y + 23} Z M${x - 28} ${y} H${x + 28} M${x - 3} ${y - 23} L${x - 10} ${y + 23} M${x + 15} ${y - 23} L${x + 6} ${y + 23}`);
const battery = (x, y) =>
  path(`M${x - 28} ${y - 19} H${x + 28} M${x - 14} ${y - 6} H${x + 14} M${x - 28} ${y + 8} H${x + 28} M${x - 14} ${y + 21} H${x + 14}`);
const grid = (x, y) =>
  `<g fill="none" stroke="${C.ink}" stroke-width="3"><circle cx="${x}" cy="${y - 12}" r="18"/><circle cx="${x}" cy="${y + 13}" r="18"/></g>`;
const building = (x, y) =>
  path(`M${x - 36} ${y + 48} V${y - 42} H${x + 36} V${y + 48} Z M${x - 8} ${y + 48} V${y + 26} H${x + 8} V${y + 48} M${x - 18} ${y - 22} h8 M${x + 10} ${y - 22} h8 M${x - 18} ${y + 2} h8 M${x + 10} ${y + 2} h8`);
const person = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${path("M-30 44 C-30 6 30 6 30 44 Z")}<circle cx="0" cy="-14" r="17" fill="none" stroke="${C.ink}" stroke-width="3"/></g>`;
const lock = (x, y) =>
  `<rect x="${x - 21}" y="${y - 12}" width="42" height="33" rx="4" fill="${C.yellow}"/>` +
  path(`M${x - 12} ${y - 13} V${y - 24} a12 12 0 0 1 24 0 V${y - 13}`, C.yellow, 5);
const tick = (x, y) => path(`M${x - 9} ${y} l7 8 l12 -16`, C.ink, 3.5);

// --- 1. AI energy manager ---------------------------------------------------
function ems() {
  const X = [430, 825, 1220], W = 320, H = 236, A = 172, B = 526;
  const mid = (i) => X[i] + W / 2;
  const cell = (i, y, name) => box(X[i], y, W, H) + text(mid(i), y + 44, name, { size: 30 });
  let s = title("One cycle, every 15 minutes");

  // Plant: sources, three-phase bus, loads
  s += text(180, 216, "Plant", { size: 30 });
  s += solar(100, 272) + battery(184, 272) + grid(262, 272);
  for (const x of [100, 184, 262]) s += energy(`M${x} 306 V396`);
  s += bus(M, 300, 412);
  s += energy("M180 428 V514") + `<path d="M168 508 H192 L180 530 Z" fill="${C.ink}"/>`;
  s += building(180, 586) + soft(180, 676, "load");

  s += data("M318 300 H416", 418, 300, "right") + soft(365, 278, "readings");

  // Data check: one bad reading is left out
  s += cell(0, A, "Data check");
  s += path(`M${X[0] + 36} 322 L514 306 L550 282`) + path("M622 292 L664 272 L714 284");
  s += path("M550 282 L622 292", C.line, 3, 'stroke-dasharray="4 8"');
  for (const [x, y] of [[466, 322], [514, 306], [550, 282], [622, 292], [664, 272], [714, 284]]) s += dot(x, y);
  s += path("M577 327 l18 18 M595 327 l-18 18", C.ink, 4) + soft(mid(0), 388, "bad readings out");
  s += data("M762 300 H811", 813, 300, "right");

  // Forecast: solar and load, each with a likely range
  s += cell(1, A, "Forecast");
  s += `<path d="M880 356 C930 350 950 258 1000 254 C1050 258 1080 350 1118 356 C1070 364 1050 316 1000 312 C950 316 930 364 880 356 Z" fill="${C.go}" opacity=".3"/>`;
  s += path("M880 356 C930 356 950 284 1000 282 C1050 284 1080 356 1118 356", C.go, 4);
  s += `<path d="M850 312 C910 280 960 340 1010 318 C1060 290 1090 260 1122 262 V304 C1090 306 1060 330 1010 350 C960 366 910 316 850 330 Z" fill="${C.ink}" opacity=".18"/>`;
  s += path("M850 321 C910 298 960 353 1010 334 C1060 310 1090 283 1122 283", C.ink, 4);
  s += text(910, 262, "solar", { fill: C.go }) + text(1090, 250, "load");
  s += soft(mid(1), 394, "with a likely range");
  s += data("M1157 300 H1206", 1208, 300, "right");

  // Power-cut scenarios: one future without a cut, others with a gap
  s += cell(2, A, "Power-cut scenarios");
  s += dot(1258, 300, 7);
  [[252, 0], [300, 1386], [348, 1440]].forEach(([y, gap]) => {
    s += path(`M1258 300 C1290 300 1290 ${y} 1322 ${y} ${gap ? `H${gap} M${gap + 44} ${y}` : ""} H1504`, C.ink, 3.5);
    if (gap) s += path(`M${gap} ${y - 9} v18 M${gap + 44} ${y - 9} v18`, C.ink, 3.5);
  });
  s += soft(mid(2), 394, "cut or no cut");
  s += data(`M${mid(2)} ${A + H + 12} V${B - 14}`, mid(2), B - 12, "down");

  // Planner: charge and discharge steps
  s += cell(2, B, "Planner");
  [22, 40, 48, 30, -18, -36, -46, -28].forEach((h, i) => {
    const x = 1258 + i * 31;
    s += `<rect x="${x}" y="${h > 0 ? 646 - h : 646}" width="22" height="${Math.abs(h)}" fill="${h > 0 ? C.go : "none"}" stroke="${C.go}" stroke-width="2.5"/>`;
  });
  s += path("M1248 646 H1512", C.line) + soft(mid(2), B + 220, "the next six hours");
  s += data("M1208 654 H1159", 1157, 654, "left");

  // 17 checks
  s += cell(1, B, "17 checks");
  for (let i = 0; i < 17; i++) {
    const row = i < 6 ? 0 : i < 12 ? 1 : 2, col = i - row * 6;
    s += tick(872 + col * 45 + (row === 2 ? 22 : 0), 606 + row * 40);
  }
  s += soft(mid(1), B + 220, "before any switching");
  s += data("M813 654 H764", 762, 654, "left");

  // Advice on screen
  s += cell(0, B, "Advice on screen");
  s += box(478, 594, 118, 78) + path("M537 672 V694 M508 694 H566") + path("M496 616 H578 M496 634 H560 M496 652 H570", C.soft, 3);
  s += person(666, 646) + soft(mid(0), B + 220, "people decide");

  // The locked way back to the plant
  s += path("M416 640 H394 M340 640 H262", C.line, 3.5, 'stroke-dasharray="9 9"');
  s += lock(366, 640) + soft(358, 702, "advice") + soft(358, 734, "only");
  return s + foot("The software plans and explains. It switches nothing.");
}

// --- 2. EV charger load balancing -------------------------------------------
function ev() {
  let s = title("Cars get the power the building is not using");
  // Power, along the top
  s += grid(104, 252) + path("M122 252 H168");
  s += bus(168, 1540, 252);
  s += text(M, 338, "Grid supply", { at: "start" }) + soft(M, 374, "limit 100 A", { at: "start" });
  s += ring(400, 252, 32) + text(400, 264, "A", { size: 32 }) + text(400, 194, "Smart meter");
  s += energy("M680 268 V340") + `<path d="M668 336 H692 L680 358 Z" fill="${C.ink}"/>`;
  s += building(680, 412) + text(736, 408, "Building", { at: "start" }) + soft(736, 444, "uses 64 A", { at: "start" });
  // Chargers with different limits
  [[1010, 12], [1230, 8], [1450, 6]].forEach(([x, amps], i) => {
    s += energy(`M${x} 268 V340`) + `<path d="M${x - 12} 336 H${x + 12} L${x} 358 Z" fill="${C.ink}"/>`;
    s += `<rect x="${x - 34}" y="364" width="68" height="104" rx="8" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    s += path(`M${x + 5} 382 L${x - 11} 412 H${x + 9} L${x - 5} 442`, C.go, 4);
    s += path(`M${x + 34} 400 h12 v44 a10 10 0 0 0 20 0 v-24`);
    s += text(x, 510, `up to ${amps} A`);
    s += data(`M${x} 632 V536`, x, 532, "up");
    if (i === 0) s += soft(x + 18, 590, "limits", { at: "start" });
  });
  // Data, along the bottom
  s += data("M400 296 V560", 400, 562, "down") + soft(384, 470, "MQTT", { at: "end" });
  s += box(M, 576, 740, 196) + text(M + 28, 622, "Balancer", { size: 32, at: "start" });
  const k = 684 / 100, x0 = M + 28;
  s += `<rect x="${x0}" y="646" width="${64 * k}" height="46" fill="${C.line}" fill-opacity=".45" stroke="${C.ink}" stroke-width="3"/>`;
  s += `<rect x="${x0 + 64 * k}" y="646" width="${26 * k}" height="46" fill="${C.go}" fill-opacity="${C.tint}" stroke="${C.go}" stroke-width="3"/>`;
  s += `<rect x="${x0 + 90 * k}" y="646" width="${10 * k}" height="46" fill="none" stroke="${C.line}" stroke-width="3" stroke-dasharray="7 7"/>`;
  s += text(x0 + 32 * k, 679, "building 64 A") + text(x0 + 77 * k, 679, "spare 26 A", { fill: C.go }) + soft(x0 + 95 * k, 679, "10 A");
  s += soft(x0, 744, "limit 100 A − margin 10 A − building 64 A = spare 26 A", { size: 26, at: "start" });
  s += data("M812 702 H926", 928, 702, "right");
  s += box(940, 640, 600, 124) + text(1240, 692, "OCPP server", { size: 32 }) + soft(1240, 736, "tells each charger its limit");
  return s + foot("Example numbers. 12 + 8 + 6 = 26 A, so the site stays 10 A below its limit.");
}

// --- 3. IESL digital platform -----------------------------------------------
function iesl() {
  let s = title("Three front doors, one system behind them");
  const X = [M, 580, 1100], W = 440, c = X.map((x) => x + W / 2);
  ["Website", "Mobile apps", "Member information system"].forEach((n, i) => {
    s += box(X[i], 168, W, 250) + text(c[i], 390, n, { size: 30 });
    s += data(`M${c[i]} 444 V506`, c[i], 508, "down") + head(c[i], 430, "up", C.blue);
  });
  // Browser
  s += box(c[0] - 95, 200, 190, 130) + path(`M${c[0] - 95} 230 H${c[0] + 95}`);
  s += [0, 1, 2].map((i) => dot(c[0] - 78 + i * 16, 215, 4)).join("");
  s += path(`M${c[0] - 72} 256 H${c[0] + 4} M${c[0] - 72} 278 H${c[0] - 10} M${c[0] - 72} 300 H${c[0] + 4}`, C.soft) + box(c[0] + 26, 252, 48, 52, C.soft);
  // Phones
  for (const x of [c[1] - 84, c[1] + 12])
    s += `<rect x="${x}" y="196" width="72" height="136" rx="12" fill="none" stroke="${C.ink}" stroke-width="3"/>` +
      path(`M${x + 27} 318 h18`) + path(`M${x + 16} 226 h40 M${x + 16} 248 h28 M${x + 16} 270 h40`, C.soft);
  // Member records
  s += `<rect x="${c[2] - 102}" y="200" width="204" height="130" rx="10" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  s += person(c[2] - 54, 262, 0.9) + path(`M${c[2] + 2} 240 h76 M${c[2] + 2} 266 h54 M${c[2] + 2} 292 h76`, C.soft);
  // Shared backend
  s += box(M, 522, 1480, 236) + text(M + 36, 574, "One shared backend", { size: 34, at: "start" });
  s += ring(170, 656, 20) + path("M190 656 H244 M222 656 v16 M240 656 v16");
  s += text(276, 652, "Identity", { size: 32, at: "start" }) + soft(276, 692, "one sign-in", { at: "start" });
  s += path("M718 634 l-26 22 l26 22 M762 634 l26 22 l-26 22 M748 628 l-16 56");
  s += text(820, 652, "Services", { size: 32, at: "start" }) + soft(820, 692, "used by all three", { at: "start" });
  s += path("M1158 636 v44 c0 18 72 18 72 0 v-44 M1158 658 c0 18 72 18 72 0") + `<ellipse cx="1194" cy="636" rx="36" ry="13" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  s += text(1262, 652, "Records", { size: 32, at: "start" }) + soft(1262, 692, "member data", { at: "start" });
  return s + foot("Simplified view. Work in progress.");
}

// --- 4. AI development toolkit ----------------------------------------------
function toolkit() {
  let s = title("AI agents do much of the typing, a person approves");
  // Machines
  s += path("M118 292 V186 H282 V292 M84 312 H316 L300 292 H100 Z") + path("M146 220 l16 14 l-16 14 M174 250 h28", C.go, 3.5);
  s += text(200, 358, "Laptop", { size: 30 });
  s += data("M352 250 H606", 608, 250, "right") + soft(480, 228, "SSH");
  for (const x of [640, 860, 1080]) {
    s += `<rect x="${x}" y="206" width="184" height="92" rx="10" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    s += path(`M${x + 24} 238 h72 M${x + 24} 264 h72`, C.soft) + dot(x + 150, 252, 9, C.go);
  }
  s += text(952, 358, "Mini PCs that stay on", { size: 30 });
  s += soft(1300, 262, "sessions keep", { at: "start" }) + soft(1300, 298, "running", { at: "start" });
  s += data("M952 378 V414", 952, 418, "down");
  // The work that runs on them
  s += box(M, 432, 1140, 330, C.line, 'stroke-dasharray="4 10"');
  const y = 588;
  s += box(92, 508, 256, 160) + text(220, 578, "Planner", { size: 32 }) + soft(220, 620, "strong model");
  [506, 588, 670].forEach((wy) => {
    s += data(`M360 ${y} C420 ${y} 410 ${wy} 474 ${wy}`, 478, wy, "right");
    s += box(492, wy - 30, 254, 60) + text(619, wy + 10, "Scoped task");
    s += path(`M758 ${wy} C814 ${wy} 806 ${y} 858 ${y}`, C.blue, 3.5, 'stroke-dasharray="9 9"');
  });
  s += head(872, y, "right", C.blue) + path(`M858 ${y} H870`, C.blue, 3.5);
  s += soft(619, 742, "cheaper models");
  // Gate
  s += box(886, 488, 282, 200) + text(1027, 548, "Gate", { size: 32 });
  s += tick(940, 588) + text(968, 598, "tests", { at: "start" });
  s += tick(940, 634) + text(968, 644, "review", { at: "start" });
  s += data(`M1180 ${y} H1296`, 1298, y, "right");
  // Person
  s += person(1410, 580, 1.5) + text(1410, 702, "A person", { size: 30 }) + soft(1410, 742, "approves the release");
  return s + foot("No task passes without evidence.");
}

// --- pieces used by the diagrams below --------------------------------------
const round = (x, y, w, h, r, color = C.ink, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${color}" stroke-width="3" ${extra}/>`;
const link = (d) => path(d, C.blue, 3.5, 'stroke-dasharray="9 9"');
const house = (x, y, color = C.ink, extra = "") =>
  path(`M${x - 46} ${y - 4} L${x} ${y - 44} L${x + 46} ${y - 4} M${x - 34} ${y - 12} V${y + 42} H${x + 34} V${y - 12} M${x - 9} ${y + 42} V${y + 14} H${x + 9} V${y + 42}`, color, 3, extra);
const db = (x, y) =>
  path(`M${x - 26} ${y - 16} v34 c0 14 52 14 52 0 v-34 M${x - 26} ${y + 1} c0 14 52 14 52 0`) +
  `<ellipse cx="${x}" cy="${y - 16}" rx="26" ry="10" fill="none" stroke="${C.ink}" stroke-width="3"/>`;

// --- 5. Energy meters for homes and apartments ------------------------------
function meters() {
  let s = title("Every home sees its own electricity use");
  const Y = [232, 384, 536, 700], names = ["House", "House", "Apartment", "Next home"];
  s += soft(362, 168, "energy meter") + soft(1416, 160, "own dashboard");
  Y.forEach((y, i) => {
    const next = i === 3, color = next ? C.line : C.ink, dash = next ? 'stroke-dasharray="4 9"' : "";
    s += i === 2 ? building(110, y) : house(110, y, color, dash);
    s += (next ? soft : text)(172, y + 10, names[i], { at: "start" });
    // Meter: a dial with a needle
    s += `<circle cx="362" cy="${y}" r="36" fill="none" stroke="${color}" stroke-width="3" ${dash}/>`;
    s += path(`M340 ${y + 8} a23 23 0 0 1 44 0 M362 ${y + 10} l${[9, -10, 3, 0][i]} -20`, next ? C.line : C.go, 3.5);
    // Readings in, the household's own page out
    const cy = [340, 384, 428, 470][i];
    s += path(`M412 ${y} C520 ${y} 500 ${cy} 600 ${cy}`, next ? C.line : C.blue, 3.5, 'stroke-dasharray="9 9"') + head(606, cy, "right", next ? C.line : C.blue);
    s += path(`M984 ${cy} C1130 ${cy} 1110 ${y} 1262 ${y}`, next ? C.line : C.blue, 3.5, 'stroke-dasharray="9 9"') + head(1268, y, "right", next ? C.line : C.blue);
    s += round(1292, y - 56, 248, 112, 8, color, dash);
    if (next) s += soft(1416, y + 10, "add a meter");
    else {
      s += path(`M1316 ${y + 34} H1516`, C.line);
      [[22, 34, 52, 40, 62, 48], [40, 28, 24, 44, 36, 58], [16, 30, 26, 20, 38, 30]][i].forEach((h, k) => {
        s += `<rect x="${1320 + k * 34}" y="${y + 34 - h}" width="22" height="${h}" fill="${C.go}"/>`;
      });
    }
  });
  s += text(592, 282, "MQTT");
  s += path("M690 488 H900 A62 62 0 0 0 912 366 A92 92 0 0 0 740 330 A80 80 0 0 0 690 488 Z");
  s += text(796, 412, "Small cloud", { size: 32 }) + text(796, 450, "service", { size: 32 });
  s += soft(796, 540, "paid by use");
  return s + foot("Costs almost nothing at today's size. It grows by adding meters. Example charts.");
}

// --- 6. On-site work: network, cameras, home automation ---------------------
function home() {
  let s = title("One network under the cameras, the Wi-Fi and the lights");
  s += path("M60 280 L560 158 L1060 280 M100 270 V766 H1020 V270");
  // Cabinet
  s += round(810, 318, 150, 320, 8);
  [346, 404, 462].forEach((y) => {
    s += box(828, y, 114, 40, C.soft) + dot(846, y + 20, 5, C.go) + dot(864, y + 20, 5, C.go) + path(`M884 ${y + 20} h42`, C.soft);
  });
  s += box(828, 526, 114, 88, C.soft) + path("M846 552 h78 M846 574 h78", C.soft) + dot(846, 596, 5, C.go);
  s += text(885, 684, "Network", {}) + text(885, 720, "cabinet");
  // Cameras
  s += text(140, 352, "CCTV cameras", { at: "start" });
  for (const x of [470, 620]) {
    s += `<g transform="translate(${x} 316) rotate(14)">${box(-36, -15, 62, 30)}${path("M26 -9 L42 -15 V15 L26 9")}</g>` + path(`M${x - 8} 332 V362`);
  }
  s += link("M462 362 H790") + head(794, 362, "right", C.blue);
  // Access point
  s += text(140, 458, "Wi-Fi access point", { at: "start" });
  s += path("M508 470 H582 M545 470 V452 M529 446 a22 22 0 0 1 32 0 M515 430 a42 42 0 0 1 60 0");
  s += link("M600 460 H790") + head(794, 460, "right", C.blue) + head(596, 460, "left", C.blue);
  // Home Assistant joins lights, climate and sensors
  s += box(530, 556, 226, 84) + text(643, 608, "Home Assistant");
  s += link("M770 598 H790") + head(794, 598, "right", C.blue);
  s += link("M180 534 H643 M180 534 V556 M308 534 V556 M436 534 V556 M643 534 V548");
  s += path("M168 630 h24 M171 642 h18 M168 622 c0 -12 -12 -14 -12 -30 a24 24 0 0 1 48 0 c0 16 -12 18 -12 30 Z", C.yellow);
  s += path("M300 618 V580 a8 8 0 0 1 16 0 V618 a15 15 0 1 1 -16 0 M308 632 V596");
  s += ring(436, 608, 9) + path("M416 590 a28 28 0 0 0 0 36 M456 590 a28 28 0 0 1 0 36");
  s += soft(180, 692, "lights") + soft(308, 692, "climate") + soft(436, 692, "sensors");
  // Tunnel to a phone
  s += path("M1110 432 H1310 a18 46 0 0 1 0 92 H1110") + `<ellipse cx="1110" cy="478" rx="18" ry="46" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  s += link("M986 478 H1376") + head(980, 478, "left", C.blue) + head(1382, 478, "right", C.blue);
  s += lock(1212, 392) + text(1212, 574, "Secure tunnel");
  s += round(1408, 370, 116, 216, 16) + path("M1452 566 h28");
  s += box(1426, 398, 80, 54, C.soft) + path("M1426 440 l24 -20 l18 14 l16 -12 l22 18", C.soft);
  s += round(1426, 474, 44, 22, 11, C.go) + dot(1459, 485, 6, C.go) + round(1426, 512, 44, 22, 11, C.soft) + dot(1437, 523, 6, C.soft);
  s += text(1466, 634, "Phone") + soft(1466, 670, "anywhere");
  return s + foot("General example. The drawing shows no real site.");
}

// --- 7. ProjectHub payment control ------------------------------------------
function payments() {
  let s = title("Nobody can confirm their own payment");
  // The allowed path
  s += person(160, 236, 1.4) + text(160, 342, "Person A", { size: 30 });
  s += data("M244 246 H414", 416, 246, "right") + soft(330, 222, "starts");
  s += box(434, 176, 290, 144) + text(579, 238, "Payment", { size: 32 }) + soft(579, 282, "waiting");
  s += data("M738 246 H816", 818, 246, "right");
  s += person(908, 236, 1.4) + text(908, 342, "Person B", { size: 30 }) + soft(908, 380, "someone else");
  s += data("M992 246 H1194", 1196, 246, "right") + soft(1092, 222, "confirms");
  s += box(1214, 176, 326, 144, C.go) + text(1410, 260, "Paid", { size: 36, fill: C.go }) + path("M1298 248 l16 18 l28 -36", C.go, 6);
  // The refused path
  s += path("M160 364 V452 H716", C.line, 3.5, 'stroke-dasharray="9 9"') + head(722, 452, "right", C.line);
  s += soft(440, 434, "A tries to confirm");
  s += lock(764, 452) + text(810, 462, "The database refuses", { size: 30, at: "start" });
  // History
  s += box(M, 524, 1480, 240) + text(M + 36, 576, "History", { size: 32, at: "start" }) + soft(218, 576, "each step adds a line at the end", { at: "start" });
  s += path("M108 640 H1040") + path("M1040 640 H1480", C.line, 3.5, 'stroke-dasharray="9 9"') + head(1486, 640, "right", C.line);
  [["Payment started", "Person A, date and time"], ["Payment confirmed", "Person B, date and time"]].forEach(([a, b], i) => {
    const x = 108 + i * 466;
    s += dot(x, 640, 10) + text(x - 12, 696, a, { at: "start" }) + soft(x - 12, 734, b, { at: "start" });
  });
  s += ring(1040, 640, 10, C.line) + soft(1028, 696, "next step", { at: "start" });
  return s + foot("The rule sits in the database, not only on the screen.");
}

// --- 8. Solar operations, two countries -------------------------------------
function solarOps() {
  let s = title("One deployment, two countries, separate books");
  [[M, "Sri Lanka", "Rs", "Sri Lankan rupees", "English, Sinhala, Tamil"], [1100, "United Kingdom", "£", "Pounds sterling", "English"]].forEach(([x, name, sign, money, langs]) => {
    s += box(x, 172, 440, 330) + path(`M${x} 236 H${x + 440}`) + text(x + 220, 215, name, { size: 30 });
    s += [0, 1, 2].map((i) => dot(x + 24 + i * 16, 204, 4)).join("");
    s += db(x + 62, 290) + text(x + 116, 300, "Own database", { at: "start" });
    s += text(x + 62, 384, sign, { size: 34, fill: C.go }) + text(x + 116, 382, money, { at: "start" });
    s += text(x + 62, 460, "Aa", { size: 34, fill: C.soft }) + text(x + 116, 459, langs, { at: "start" });
  });
  s += box(660, 236, 280, 170) + solar(800, 290) + text(800, 366, "One deployment", { size: 30 });
  s += data("M532 321 H640", 642, 321, "right") + head(516, 321, "left", C.blue);
  s += data("M1068 321 H960", 958, 321, "left") + head(1084, 321, "right", C.blue);
  s += soft(800, 452, "the web address") + soft(800, 488, "sets the country");
  // One job, start to finish
  s += soft(M, 570, "The same steps in both countries", { at: "start" });
  ["Lead", "Proposal", "Quotation", "Installation", "Yearly service"].forEach((n, i) => {
    const x = M + i * 308, c = x + 124;
    s += box(x, 596, 248, 164) + text(c, 736, n, { size: 30 });
    if (i < 4) s += path(`M${x + 260} 678 H${x + 294}`, C.blue, 3.5) + head(x + 297, 678, "right", C.blue);
    s += [
      () => path(`M${c - 24} 626 c4 34 22 54 50 58 l8 -18 l-18 -10 l-9 8 c-8 -5 -12 -11 -14 -19 l9 -8 l-8 -18 Z`),
      () => solar(c, 654),
      () => path(`M${c - 24} 620 H${c + 10} L${c + 24} 634 V688 H${c - 24} Z M${c - 12} 644 h24 M${c - 12} 658 h24 M${c - 12} 672 h14`),
      () => path(`M${c - 48} 660 L${c} 620 L${c + 48} 660 M${c - 34} 654 V690 H${c + 34} V654`) + path(`M${c + 8} 634 L${c + 34} 655`, C.go, 8),
      () => path(`M${c - 28} 630 H${c + 28} V688 H${c - 28} Z M${c - 28} 646 H${c + 28} M${c - 14} 622 v14 M${c + 14} 622 v14`) + path(`M${c - 11} 667 l8 8 l14 -16`, C.go, 4),
    ][i]();
  });
  return s + foot("Each country keeps its own customers and money records.");
}

// --- 9. Attendance for several organisations --------------------------------
function attendance() {
  let s = title("One deployment, three organisations, no shared data");
  s += box(M, 168, 920, 84) + text(520, 221, "One deployment", { size: 32 });
  const logo = [
    (x) => `<circle cx="${x}" cy="366" r="15" fill="${C.go}"/>`,
    (x) => `<path d="M${x} 349 L${x + 17} 381 H${x - 17} Z" fill="${C.yellow}"/>`,
    (x) => `<rect x="${x - 14}" y="352" width="28" height="28" fill="${C.blue}"/>`,
  ];
  const modules = ["Attendance", "Leave", "Rosters", "Payroll"], on = [[1, 1, 0, 1], [1, 0, 1, 0], [1, 1, 1, 1]];
  ["A", "B", "C"].forEach((n, i) => {
    const x = M + i * 320, c = x + 140;
    s += data(`M${c} 266 V312`, c, 316, "down");
    s += box(x, 330, 280, 434) + path(`M${x} 402 H${x + 280}`);
    s += logo[i](x + 36) + text(x + 66, 376, `Organisation ${n}`, { at: "start" });
    s += db(x + 48, 452) + text(x + 88, 462, "own data", { at: "start" }) + path(`M${x + 24} 506 H${x + 256}`, C.line);
    modules.forEach((m, k) => {
      const y = 556 + k * 54;
      s += on[i][k] ? tick(x + 48, y - 9) + text(x + 88, y, m, { at: "start" }) : path(`M${x + 38} ${y - 9} h20`, C.soft, 3.5) + soft(x + 88, y, m, { at: "start" });
    });
  });
  // Check-in inside the site boundary
  s += `<circle cx="1300" cy="496" r="206" fill="${C.go}" fill-opacity=".08" stroke="${C.go}" stroke-width="4" stroke-dasharray="14 12"/>`;
  s += building(1196, 500) + soft(1196, 588, "site");
  s += round(1286, 402, 104, 190, 14) + path("M1326 574 h24") + path("M1316 478 l16 18 l28 -36", C.go, 6);
  s += soft(1338, 536, "in", { size: 30 }) + text(1338, 630, "Phone");
  s += path("M1338 388 V210 H1000", C.blue, 3.5, 'stroke-dasharray="9 9"') + head(994, 210, "left", C.blue) + soft(1168, 190, "check-in");
  s += text(1300, 750, "Site boundary", { size: 30, fill: C.go });
  return s + foot("Example organisations and modules. A check-in from outside the boundary waits for a person.");
}

// --- pieces used by the two diagrams below ----------------------------------
const inverter = (x, y) =>
  round(x - 32, y - 32, 64, 64, 8) + path(`M${x - 20} ${y} q10 -26 20 0 q10 26 20 0`, C.go, 3.5);
const bell = (x, y) =>
  path(`M${x - 30} ${y + 16} c9 -9 9 -18 9 -32 a21 21 0 0 1 42 0 c0 14 0 23 9 32 Z M${x} ${y - 38} v-6 M${x - 8} ${y + 26} a8 8 0 0 0 16 0`, C.yellow, 3.5);

// --- 10. Oversight energy platform ------------------------------------------
function oversight() {
  let s = title("One energy platform, four kinds of user");
  const Y = [236, 388, 540, 692], cy = [330, 414, 498, 582];
  // Sources on the left. All but the meters also take commands, so their arrows have two heads
  [
    ["Energy meters", (y) => ring(110, y, 36) + path(`M88 ${y + 8} a23 23 0 0 1 44 0 M110 ${y + 10} l9 -20`, C.go, 3.5)],
    ["Smart devices", (y) => round(76, y - 34, 68, 68, 12) + ring(110, y, 22) + dot(102, y, 4) + dot(118, y, 4)],
    ["Solar inverters", (y) => inverter(110, y)],
    ["Batteries", (y) => round(72, y - 23, 68, 46, 6) + path(`M148 ${y - 8} v16`, C.ink, 5) + path(`M88 ${y - 9} v18 M103 ${y - 9} v18 M118 ${y - 9} v18`, C.go, 8)],
  ].forEach(([name, icon], i) => {
    s += icon(Y[i]) + text(172, Y[i] + 10, name, { at: "start" });
    s += link(`M396 ${Y[i]} C466 ${Y[i]} 456 ${cy[i]} 524 ${cy[i]}`) + head(528, cy[i], "right", C.blue);
    if (i) s += head(392, Y[i], "left", C.blue);
  });
  // The platform
  s += box(542, 186, 460, 560) + text(772, 242, "Oversight", { size: 34 }) + path("M542 270 H1002");
  s += path("M772 296 V720 M568 508 H976", C.line);
  s += path("M628 356 V382 H686 V356") + path("M657 312 V356", C.blue, 3.5) + head(657, 360, "down", C.blue);
  s += db(880, 344) + ring(911, 368, 18) + path("M911 358 V368 H919");
  s += round(626, 550, 62, 32, 16, C.go) + dot(672, 566, 9, C.go) + round(626, 592, 62, 32, 16, C.soft) + dot(642, 608, 9, C.soft);
  s += bell(887, 590);
  [[657, 434, "Collect", "live readings"], [887, 434, "Store", "with the time"], [657, 672, "Control", "loads, batteries"], [887, 672, "Alert", "by fixed rules"]].forEach(([x, y, a, b]) => {
    s += text(x, y, a, { size: 32 }) + soft(x, y + 38, b);
  });
  // People on the right
  [
    [["Homes"], (y) => house(1212, y)],
    [["Plant and building", "operators"], (y) => building(1212, y)],
    [["Solar companies"], (y) => solar(1212, y)],
    [["Utilities"], (y) => path(`M1188 ${y + 44} L1205 ${y - 26} L1212 ${y - 44} L1219 ${y - 26} L1236 ${y + 44} M1180 ${y - 12} v-10 H1244 v10 M1186 ${y + 12} v-10 H1238 v10 M1199 ${y + 4} L1231 ${y + 28} M1225 ${y + 4} L1193 ${y + 28}`)],
  ].forEach(([lines, icon], i) => {
    s += icon(Y[i]) + lines.map((l, k) => text(1276, Y[i] + 10 + (k - (lines.length - 1) / 2) * 36, l, { at: "start" })).join("");
    s += link(`M1016 ${cy[i]} C1086 ${cy[i]} 1070 ${Y[i]} 1138 ${Y[i]}`) + head(1142, Y[i], "right", C.blue);
  });
  return s + foot("Simplified view. Two-way arrows: the platform can also send commands.");
}

// --- 11. Solar plant SCADA --------------------------------------------------
function solarScada() {
  let s = title("Live solar plant data, on a diagram you can edit");
  // The plant: panels feed inverters, a weather station stands beside them, and the server is on site too
  s += box(M, 172, 872, 584, C.line, 'stroke-dasharray="4 10"') + text(88, 222, "Solar plant", { size: 30, at: "start" });
  for (const x of [140, 260, 380]) s += solar(x, 288) + energy(`M${x} 320 V364`) + inverter(x, 408);
  s += text(260, 490, "Inverters") + path("M88 528 H432", C.line);
  s += path("M160 612 V640 M160 680 V716 M132 716 H188 M114 612 H206 M114 612 V588 M206 612 V588");
  s += path("M92 588 H136 M92 578 a10 10 0 0 0 0 20 Z M136 578 a10 10 0 0 1 0 20 Z") + path("M184 588 H228 M184 576 v24 M216 578 L228 588 L216 598");
  s += box(142, 640, 36, 40) + text(262, 650, "Weather", { at: "start" }) + text(262, 686, "station", { at: "start" });
  s += ring(310, 584, 11, C.yellow) + path("M310 564 v-6 M310 604 v6 M290 584 h-6 M330 584 h6 M296 570 l-4 -4 M324 570 l4 -4 M296 598 l-4 4 M324 598 l4 4", C.yellow);
  // Read over OPC UA
  s += data("M446 408 H584", 586, 408, "right") + data("M446 652 H584", 586, 652, "right");
  s += text(515, 526, "OPC UA") + soft(515, 562, "readings");
  // Server at the site
  s += box(600, 202, 302, 524) + text(751, 252, "Server", { size: 32 }) + path("M600 276 H902");
  s += path("M677 308 V406 H825") + path("M690 396 C724 394 728 326 754 326 C780 326 784 394 816 396", C.go, 4) + text(751, 456, "History", { size: 30 });
  s += path("M628 496 H874", C.line) + bell(751, 580) + text(751, 676, "Alarms", { size: 30 });
  s += data("M916 464 H1092", 1094, 464, "right") + text(1022, 440, "WebSocket") + soft(1022, 508, "live values");
  // Browser with the plant diagram: one inverter is being moved
  s += box(1110, 172, 430, 584) + path("M1110 236 H1540") + text(1318, 215, "Browser", { size: 30 });
  s += [0, 1, 2].map((i) => dot(1134 + i * 16, 204, 4)).join("");
  s += round(1448, 184, 76, 40, 8, C.blue) + text(1486, 213, "Edit", { size: 26 });
  s += grid(1325, 290) + text(1366, 300, "612 kW", { fill: C.go, at: "start" }) + path("M1325 321 V360");
  s += bus(1160, 1490, 376);
  for (const x of [1190, 1325, 1460]) s += path(`M${x} 392 V426`) + inverter(x, 460) + path(`M${x} 494 V530`) + solar(x, 556);
  s += path("M1416 416 H1504 V504 H1416 Z", C.blue, 3, 'stroke-dasharray="7 8"');
  for (const [x, y] of [[1416, 416], [1504, 416], [1416, 504]]) s += `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${C.blue}"/>`;
  s += `<path d="M1494 492 v36 l9 -8 l7 16 l8 -4 l-7 -15 h12 Z" fill="${C.ink}" stroke="${C.bg}" stroke-width="3"/>`;
  s += text(1325, 652, "Plant diagram", { size: 30 }) + soft(1325, 694, "change it by drag and drop");
  return s + foot("Simplified diagram with an example value. Editing the plant diagram needs no programmer.");
}

// --- 12. Home server cluster ------------------------------------------------
function homeCluster() {
  let s = title("Two servers and one small tie-breaker");
  const X = [412, 685, 958], W = 244, c = X.map((x) => x + W / 2);
  const service = (x, w, a, b) => box(x, 186, w, 114) + text(x + w / 2, 236, a, { size: 30 }) + soft(x + w / 2, 274, b);
  const machine = (x, w, h, name) =>
    round(x, 352, w, h, 10) + dot(x + 30, 384, 6, C.go) + dot(x + 50, 384, 6, C.go) +
    path(`M${x + 74} 384 H${x + w - 30}`, C.soft) + text(x + w / 2, 433, name, { size: 30 });
  const vote = (x, y, label) => ring(x, y - 10, 17, C.go) + tick(x, y - 10) + text(x + 30, y, label, { fill: C.go, at: "start" });
  const agent = (y, name) =>
    round(1272, y - 18, 52, 40, 9) + dot(1288, y + 1, 5, C.go) + dot(1308, y + 1, 5, C.go) + path(`M1298 ${y - 18} v-12`) +
    text(1346, y + 11, name, { at: "start" });
  // The way in: an own device, through the lock, to everything inside the dotted line
  s += text(M, 388, "Phone or laptop", { at: "start" });
  s += path("M72 486 V414 H164 V486 M60 502 H176 L166 486 H70 Z") + round(188, 420, 44, 82, 9) + path("M204 488 h12");
  s += link("M246 462 H275") + lock(308, 462) + link("M342 462 H368") + head(374, 462, "right", C.blue);
  s += text(308, 530, "private") + text(308, 566, "network");
  s += box(384, 158, 1156, 614, C.line, 'stroke-dasharray="4 10"');
  // Services: three on the pair, Home Assistant at its own places
  s += service(X[0], W, "n8n", "automation") + service(X[1], W, "Coolify", "hosts web apps") + service(X[2], W, "Start page", "all the links");
  s += path(`M${c[0]} 300 V352 M${c[2]} 300 V352 M${c[1]} 300 V326 M${c[0]} 326 H${c[2]}`, C.line);
  s += service(1242, 270, "Home Assistant", "at four places");
  // The pair: a server and a database machine on each side
  s += machine(X[0], W, 148, "Server A") + vote(c[0] - 58, 472, "one vote") + path("M656 420 H690") + db(716, 420);
  s += machine(X[2], W, 148, "Server B") + vote(c[2] - 58, 472, "one vote") + path("M958 420 H924") + db(898, 420);
  s += link("M756 420 H858") + text(c[1], 494, "database pair");
  // Raspberry Pi: a small board with pins, a chip and three sockets
  s += round(732, 568, 150, 92, 8) + path("M750 584 H838", C.soft, 5, 'stroke-dasharray=".1 11"') + box(774, 602, 40, 40, C.soft);
  for (const [y, h] of [[578, 20], [606, 20], [634, 16]]) s += `<rect x="860" y="${y}" width="30" height="${h}" fill="${C.bg}" stroke="${C.ink}" stroke-width="3"/>`;
  s += link(`M714 614 H${c[0]} V520`) + head(c[0], 514, "up", C.blue) + link(`M908 614 H${c[2]} V520`) + head(c[2], 514, "up", C.blue);
  s += text(c[1], 700, "Raspberry Pi", { size: 30 }) + vote(c[1] - 68, 738, "third vote");
  // A machine of its own for the agents
  s += machine(1242, 270, 392, "Mini PC") + path("M1272 466 H1482", C.line) + soft(1377, 512, "AI agents");
  s += agent(582, "Hermes") + agent(676, "OpenClaw");
  return s + foot("Simplified view of a hobby set-up.");
}

// --- render -----------------------------------------------------------------
const diagrams = {
  "diagram-ems": ems, "diagram-ev-balancing": ev, "diagram-iesl": iesl, "diagram-dev-toolkit": toolkit,
  "diagram-energy-meter": meters, "diagram-home-network": home, "diagram-projecthub": payments,
  "diagram-solar-operations": solarOps, "diagram-attendance": attendance,
  "diagram-oversight": oversight, "diagram-solar-scada": solarScada, "diagram-home-cluster": homeCluster,
};
const only = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
let bad = 0;
const both = Object.entries(diagrams).flatMap(([name, draw]) => [[name, draw, DARK], [`${name}-light`, draw, LIGHT]]);
for (const [name, draw, palette] of both) {
  if (only.length && !only.includes(name.replace(/^diagram-|-light$/g, ""))) continue;
  Object.assign(C, palette);
  await page.setContent(
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Kanit&display=block">
     <style>body{margin:0;background:${C.bg}}svg{display:block;font-family:Kanit}</style>
     <svg viewBox="0 0 1600 900" width="1600" height="900" stroke-linecap="round" stroke-linejoin="round"><g>${draw()}</g></svg>`,
    { waitUntil: "networkidle" },
  );
  const problems = await page.evaluate(async ([m, min]) => {
    const out = [];
    const loaded = await document.fonts.load("30px Kanit");
    if (!loaded.length) out.push("Kanit did not load");
    const g = document.querySelector("g").getBBox();
    if (g.x < m - 2 || g.y < m - 2 || g.x + g.width > 1600 - m + 2 || g.y + g.height > 900 - m + 2)
      out.push(`outside the margin: ${[g.x, g.y, g.x + g.width, g.y + g.height].map(Math.round)}`);
    const t = [...document.querySelectorAll("text")].map((e) => ({ s: e.textContent, f: +e.getAttribute("font-size"), b: e.getBBox() }));
    t.forEach((a, i) => {
      if (a.f < min) out.push(`too small: ${a.s}`);
      for (const b of t.slice(i + 1)) {
        // The font's line box is much taller than its letters, so trim it
        const top = (q) => q.b.y + q.b.height * 0.25, end = (q) => q.b.y + q.b.height * 0.85;
        if (a.b.x < b.b.x + b.b.width && b.b.x < a.b.x + a.b.width && top(a) < end(b) && top(b) < end(a)) out.push(`overlap: ${a.s} / ${b.s}`);
      }
    });
    return out;
  }, [M, MIN]);
  problems.forEach((p) => console.error(`${name}: ${p}`));
  bad += problems.length;
  await sharp(await page.screenshot()).webp({ quality: 92 }).toFile(`${OUT}/${name}.webp`);
  console.log(`${OUT}/${name}.webp`);
}
await browser.close();
process.exitCode = bad ? 1 : 0;
