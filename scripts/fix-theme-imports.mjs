import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next") continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(tsx?)$/.test(entry)) continue;

    const original = readFileSync(full, "utf8");
    let next = original;
    next = next.replaceAll('from "@/components/menu-templates/shared', 'from "@/themes/shared');
    next = next.replaceAll('from "@/components/menu-templates/chef', 'from "@/themes/chef');
    next = next.replaceAll('from "../../shared', 'from "@/themes/shared');
    next = next.replaceAll('from "../../chef', 'from "@/themes/chef');
    next = next.replaceAll('from "../shared', 'from "@/themes/shared');
    next = next.replaceAll('from "../chef', 'from "@/themes/chef');

    if (next !== original) {
      writeFileSync(full, next);
    }
  }
}

for (const sub of ["themes", "src"]) {
  walk(path.join(root, sub));
}

console.log("fixed theme imports");
