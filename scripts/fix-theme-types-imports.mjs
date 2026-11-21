import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const typesImport = 'from "@/components/menu-templates/types"';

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
    const original = content;

    content = content.replace(/from "\.\.\/types"/g, typesImport);

    // Cross-theme sibling imports inside themes/free or themes/premium
    content = content.replace(
      /from "\.\.\/([a-z0-9-]+)\/([^"]+)"/g,
      (match, themeCode, rest) => {
        if (themeCode === "types" || themeCode === "shared" || themeCode === "chef") {
          return match;
        }
        const tier = dir.includes(`${path.sep}premium${path.sep}`) ? "premium" : "free";
        // If importing from a theme in the other tier, prefer catalog — keep free for known free themes
        const premiumCodes = new Set(["petek-waffle", "vens-coffee", "tavsan-coffee"]);
        const resolvedTier = premiumCodes.has(themeCode) ? "premium" : tier === "premium" ? "free" : "free";
        return `from "@/themes/${resolvedTier}/${themeCode}/${rest}"`;
      },
    );

    if (content !== original) writeFileSync(full, content);
  }
}

walk(path.join(root, "themes", "free"));
walk(path.join(root, "themes", "premium"));

console.log("fixed theme types imports");
