import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const themesRoot = path.join(root, "themes");
const publicRoot = path.join(root, "public", "themes");
/** Eski prod: `/menu/menu-assets/themes/{code}/v1/…` (MENU_ASSET_PREFIX). */
const legacyMenuAssetsRoot = path.join(root, "public", "menu", "menu-assets", "themes");
/** Eski rewrite: `/menu-assets/themes/{code}/v1/…` → `/themes/{code}/v1/…`. */
const legacyThemesV1Root = path.join(root, "public", "themes");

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

    for (const fileName of readdirSync(srcPublic)) {
      const srcFile = path.join(srcPublic, fileName);
      if (!statSync(srcFile).isFile()) continue;

      const legacyMenuAssetsDest = path.join(legacyMenuAssetsRoot, code, "v1");
      mkdirSync(legacyMenuAssetsDest, { recursive: true });
      cpSync(srcFile, path.join(legacyMenuAssetsDest, fileName));

      const legacyV1Dest = path.join(legacyThemesV1Root, code, "v1");
      mkdirSync(legacyV1Dest, { recursive: true });
      cpSync(srcFile, path.join(legacyV1Dest, fileName));
    }
    console.log(`synced legacy paths for ${code} (menu-assets + themes/{code}/v1)`);
  }
}

mkdirSync(publicRoot, { recursive: true });
for (const tier of TIERS) {
  syncTier(tier);
}
