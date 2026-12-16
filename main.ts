// Spot the Difference — entry point (Node 22).
// Copies the playable game from game/ into out/ so it can be opened
// directly in a desktop browser, fully offline.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "game");
const out = join(root, "out");

if (!existsSync(join(src, "index.html"))) {
  console.error("game/index.html not found — run from the repository root.");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true });

console.log("Spot the Difference is ready.");
console.log(`Open this file in a desktop browser: ${join(out, "index.html")}`);
console.log("5 levels, 5 differences each. Good luck!");
