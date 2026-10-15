/**
 * Upload theme `public/` → Seaweed bucket qr-product-images/themes/{code}/v1/
 * Local: docker compose -f ../qr-service/docker-compose.seaweedfs.yml up -d
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PRODUCT_IMAGES_BUCKET = "qr-product-images";
const MENU_THEME_STORAGE_FOLDER = "themes";
const MENU_THEME_PACK_VERSION = "v1";
const FILER_BASE = "http://localhost:8888";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function uploadFile(themeCode, filePath, fileName) {
  const objectKey = `${MENU_THEME_STORAGE_FOLDER}/${themeCode}/${MENU_THEME_PACK_VERSION}/${fileName}`;
  const target = `${FILER_BASE}/buckets/${PRODUCT_IMAGES_BUCKET}/${objectKey}`;
  const body = readFileSync(filePath);
  const response = await fetch(target, {
    method: "PUT",
    body,
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Upload failed ${target}: ${response.status} ${text}`);
  }
  console.log(`uploaded ${objectKey}`);
}

async function walkThemePublic(tierDir) {
  if (!existsSync(tierDir)) return;
  for (const code of readdirSync(tierDir)) {
    const publicDir = path.join(tierDir, code, "public");
    if (!existsSync(publicDir) || !statSync(publicDir).isDirectory()) continue;
    for (const fileName of readdirSync(publicDir)) {
      const filePath = path.join(publicDir, fileName);
      if (!statSync(filePath).isFile()) continue;
      await uploadFile(code, filePath, fileName);
    }
  }
}

for (const tier of ["free", "premium"]) {
  await walkThemePublic(path.join(root, "themes", tier));
}

console.log("done");
