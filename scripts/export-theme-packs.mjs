import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const templatesDir = path.join(root, "src", "components", "menu-templates");
const publicOut = path.join(root, "public", "themes");
const serviceOut = path.join(root, "..", "qr-service", "src", "main", "resources", "themes");

const FONT_FACE = `
  @import url("https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Instrument+Serif:ital@0;1&family=Barlow:wght@300;400;500;600&family=Inter:wght@400;700;800&family=Plus+Jakarta+Sans:wght@700&family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&family=Manrope:wght@400;500;600;700;800&display=swap");
`;

const REPLACEMENTS = {
  ALGORY_MENU_FONT_FACE: FONT_FACE,
  ALGORY_MENU_SANS: "Manrope, ui-sans-serif, system-ui, sans-serif",
  ALGORY_MENU_MONO: '"Geist Mono", ui-monospace, SFMono-Regular, monospace',
  KAHVE_SOKAGI_SANS: '"Plus Jakarta Sans", Manrope, ui-sans-serif, system-ui, sans-serif',
  KAHVE_SOKAGI_DISPLAY: "Epilogue, Manrope, ui-sans-serif, system-ui, sans-serif",
  MAISON_NOIR_SANS: '"Jost", "Helvetica Neue", sans-serif',
  MAISON_NOIR_DISPLAY: '"Cormorant Garamond", "Didot", Georgia, serif',
  MAISON_NOIR_FONT_FACE: `@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Jost:wght@200;300;400&display=swap");`,
};

const THEMES = [
  { id: "luxury", file: "luxury/styles.ts", exportName: "LUXURY_STYLES", assets: [
    ["luxury/reservation-bg.png", "reservation-bg.png"],
    ["luxury/contact-bg.png", "contact-bg.png"],
    ["luxury/feedback-bg.png", "feedback-bg.png"],
  ] },
  { id: "petite-patisserie", file: "petite-patisserie/styles.ts", exportName: "PETITE_STYLES", assets: [
    ["petite-patisserie/hero.svg", "hero.svg"],
  ] },
  { id: "folio-rouge", file: "folio-rouge/styles.ts", exportName: "FOLIO_STYLES", assets: [
    ["folio-rouge/hero.svg", "hero.svg"],
  ] },
  { id: "lucite-gris", file: "lucite-gris/styles.ts", exportName: "LUCITE_STYLES", assets: [
    ["lucite-gris/hero.svg", "hero.svg"],
  ] },
  { id: "rubric", file: "rubric/styles.ts", exportName: "RUBRIC_STYLES", assets: [
    ["rubric/hero.svg", "hero.svg"],
  ] },
  { id: "bigarade", file: "bigarade/styles.ts", exportName: "BIGARADE_STYLES", assets: [
    ["bigarade/hero.svg", "hero.svg"],
  ] },
  { id: "elixir", file: "elixir/styles.ts", exportName: "ELIXIR_STYLES", assets: [
    ["elixir/hero.svg", "hero.svg"],
  ] },
  { id: "tech-gourmet", file: "tech-gourmet/styles.ts", exportName: "TECH_GOURMET_STYLES", assets: [] },
  { id: "modern-bistro", file: "modern-bistro/styles.ts", exportName: "MODERN_BISTRO_STYLES", assets: [
    ["modern-bistro/hero-banner.png", "hero-banner.png"],
    ["modern-bistro/brand-avatar.png", "brand-avatar.png"],
    ["modern-bistro/hero.svg", "hero.svg"],
  ] },
  { id: "clever-dish-scribe", file: "clever-dish-scribe/styles.ts", exportName: "CLEVER_DISH_SCRIBE_STYLES", assets: [
    ["clever-dish-scribe/hero.svg", "hero.svg"],
  ] },
  { id: "maison-noir", file: "maison-noir/styles.ts", exportName: "MAISON_NOIR_STYLES", assets: [
    ["maison-noir/hero.jpg", "hero.jpg"],
  ] },
  { id: "kahve-sokagi", file: "kahve-sokagi/styles.ts", exportName: "KAHVE_SOKAGI_STYLES", assets: [
    ["kahve-sokagi/hero-storefront.png", "hero-storefront.png"],
    ["kahve-sokagi/logo.png", "logo.png"],
    ["kahve-sokagi/yerli-uretim.png", "yerli-uretim.png"],
  ] },
  { id: "lilas-doux", file: "lilas-doux/styles.ts", exportName: "LILAS_DOUX_STYLES", assets: [] },
];

function extractExport(src, exportName) {
  const token = `export const ${exportName} = \``;
  const start = src.indexOf(token);
  if (start < 0) {
    throw new Error(`missing ${exportName}`);
  }
  let i = start + token.length;
  let out = "";
  while (i < src.length) {
    const ch = src[i];
    if (ch === "\\" && i + 1 < src.length) {
      out += src[i + 1];
      i += 2;
      continue;
    }
    if (ch === "`") {
      return out;
    }
    out += ch;
    i += 1;
  }
  throw new Error(`unclosed ${exportName}`);
}

function interpolate(css, extras) {
  const map = { ...REPLACEMENTS, ...extras };
  return css.replace(/\$\{([A-Z0-9_]+)\}/g, (_, key) => {
    const value = map[key];
    if (value == null) {
      throw new Error(`unknown interpolation ${key}`);
    }
    return value;
  });
}

function writePack(themeId, css, assets) {
  const relDir = path.join(themeId, "v1");
  const dests = [path.join(publicOut, relDir), path.join(serviceOut, relDir)];
  for (const dest of dests) {
    fs.mkdirSync(dest, { recursive: true });
    fs.writeFileSync(path.join(dest, "theme.css"), `${css.trim()}\n`);
    for (const [from, name] of assets) {
      const src = path.join(root, "public", "menu-templates", from);
      if (!fs.existsSync(src)) {
        throw new Error(`missing asset ${src}`);
      }
      fs.copyFileSync(src, path.join(dest, name));
    }
  }
}

const modernSrc = fs.readFileSync(path.join(templatesDir, "modern-bistro", "styles.ts"), "utf8");
const modernCss = interpolate(extractExport(modernSrc, "MODERN_BISTRO_STYLES"));

for (const theme of THEMES) {
  const src = fs.readFileSync(path.join(templatesDir, theme.file), "utf8");
  const raw = extractExport(src, theme.exportName);
  const css = interpolate(raw, theme.id === "lilas-doux" ? { MODERN_BISTRO_STYLES: modernCss } : {});
  writePack(theme.id, css, theme.assets);
  console.log(theme.id);
}
