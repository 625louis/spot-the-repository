// Spot the Difference — entry point (Node 22).
// Copies the playable game and its screenshots into the output directory
// and writes dossier.json describing the entry. Fully offline.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR
  ? join(root, process.env.MAKEFUN_OUTPUT_DIR)
  : join(root, "out");

if (!existsSync(join(root, "game", "index.html"))) {
  console.error("game/index.html not found — run from the repository root.");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const dossier = {
  title: "Spot the Difference",
  summary:
    "A complete, original spot-the-difference game that plays offline in a desktop browser from its own files.",
  howToPlay:
    "Open game/index.html. Two near-identical scenes sit side by side; click the 5 differences in either scene before time runs out.",
  features: [
    "5 hand-made levels (Park Picnic, Seaside Cottage, Snowy Town, Underwater World, Space Party), 5 differences each",
    "Animated scene decoration: drifting clouds, snowfall, rising bubbles, twinkling stars",
    "3 difficulty modes (120s / 90s / 60s) with score multipliers",
    "Combo streaks, +2s time bonus per find, wrong-click time penalty and shake feedback",
    "3 hints per level, pause with screen blur, mutable sound effects",
    "Level-complete and game-complete panels with score, accuracy and persistent best score",
  ],
  tech: "Single static HTML file (HTML/CSS/JS), no network requests, no build step. Node 22 main.ts copies game/ and screenshots/ to the output directory.",
  license: "MIT",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");

console.log("Spot the Difference is ready.");
console.log(`Open this file in a desktop browser: ${join(out, "game", "index.html")}`);
console.log(`Dossier written to: ${join(out, "dossier.json")}`);
