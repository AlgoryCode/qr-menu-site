import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function patchStylesFile(filePath) {
  let content = readFileSync(filePath, "utf8");
  if (!content.includes('"/themes/')) return;

  if (!content.includes("themePublicAssetUrl")) {
    content = `import { themePublicAssetUrl } from "@/themes/assets";\n\n${content}`;
  }

  content = content.replace(
    /"\/themes\/(free|premium)\/([a-z0-9-]+)\/([^"]+)"/g,
    (_match, tier, code, file) => `themePublicAssetUrl("${tier}", "${code}", "${file}")`,
  );

  writeFileSync(filePath, content);
}

for (const tier of ["free", "premium"]) {
  const tierDir = path.join(root, "themes", tier);
  for (const code of readdirSync(tierDir)) {
    const styles = path.join(tierDir, code, "styles.ts");
    if (exists(styles)) patchStylesFile(styles);
  }
}

function exists(p) {
  try {
    return statSync(p).isFile();
  } catch {
    return false;
  }
}

console.log("patched theme style URLs");
