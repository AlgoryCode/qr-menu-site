import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const themesRoot = path.join(root, "themes");
const publicRoot = path.join(root, "public", "themes");

const TIERS = ["free", "premium"];

function syncTier(tier) {
  const tierDir = path.join(themesRoot, tier);
  if (!existsSync(tierDir)) return;

  for (const code of readdirSync(tierDir)) {
    const themeDir = path.join(tierDir, code);
    if (!statSync(themeDir).isDirectory()) continue;

    const srcPublic = path.join(themeDir, "public");
    if (!existsSync(srcPublic)) continue;

    const dest = path.join(publicRoot, tier, code);
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(path.dirname(dest), { recursive: true });
    cpSync(srcPublic, dest, { recursive: true });
    console.log(`synced ${tier}/${code} -> public/themes/${tier}/${code}`);
  }
}

mkdirSync(publicRoot, { recursive: true });
for (const tier of TIERS) {
  syncTier(tier);
}
