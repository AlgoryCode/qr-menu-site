import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const tierByCode = {
  luxury: "free",
  "petite-patisserie": "free",
  "folio-rouge": "free",
  "lucite-gris": "free",
  rubric: "free",
  bigarade: "free",
  elixir: "free",
  "tech-gourmet": "free",
  "modern-bistro": "free",
  "clever-dish-scribe": "free",
  "maison-noir": "free",
  "kahve-sokagi": "free",
  "lilas-doux": "free",
  "petek-waffle": "premium",
  "vens-coffee": "premium",
  "tavsan-coffee": "premium",
};

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next") continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(tsx?)$/.test(entry)) continue;

    let content = readFileSync(full, "utf8");
    let changed = false;
    for (const [code, tier] of Object.entries(tierByCode)) {
      const from = `/menu-templates/${code}/`;
      const to = `/themes/${tier}/${code}/`;
      if (content.includes(from)) {
        content = content.split(from).join(to);
        changed = true;
      }
    }
    if (changed) writeFileSync(full, content);
  }
}

walk(path.join(root, "themes"));
walk(path.join(root, "src"));

console.log("updated theme public URLs");
