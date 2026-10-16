/**
 * Menü ürün fotoğrafını Seaweed (qr-product-images) bucket'ına yükler ve isteğe bağlı
 * qr-api üzerinden ürünün imageUrl alanına bağlar.
 *
 * Filer (dev / iç ağ):
 *   SEAWEED_FILER_URL=http://localhost:8888 \
 *   node scripts/seaweed-upload-menu-product.mjs --menu-id 19 --file ./scripts/product-images/kofte-porsiyon.jpg
 *
 * qr-api (prod/stage — önerilen):
 *   API_BASE_URL=https://prod.qrapi.algorycode.com \
 *   ACCESS_TOKEN=eyJ... \
 *   node scripts/seaweed-upload-menu-product.mjs \
 *     --menu-id 19 --product-id 1164 --file ./scripts/product-images/kofte-porsiyon.jpg
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PRODUCT_IMAGES_BUCKET = "qr-product-images";
const PUBLIC_CDN_BASE = "https://images.algorycode.com/qr-product-images";

function parseArgs(argv) {
  const out = { menuId: null, productId: null, file: null, name: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--menu-id") out.menuId = argv[++i];
    else if (arg === "--product-id") out.productId = argv[++i];
    else if (arg === "--file") out.file = argv[++i];
    else if (arg === "--name") out.name = argv[++i];
  }
  return out;
}

function menuProductObjectKey(menuId, fileName) {
  const base = fileName.trim().replace(/^\/+/, "");
  if (base.startsWith(`menus/${menuId}/`)) return base;
  return `menus/${menuId}/products/${base}`;
}

async function uploadViaFiler({ filerBase, menuId, filePath, fileName }) {
  const objectKey = menuProductObjectKey(menuId, fileName);
  const target = `${filerBase.replace(/\/$/, "")}/buckets/${PRODUCT_IMAGES_BUCKET}/${objectKey}`;
  const body = readFileSync(filePath);
  const response = await fetch(target, { method: "PUT", body });
  if (!response.ok) {
    throw new Error(`Filer upload failed ${response.status}: ${await response.text()}`);
  }
  const imageUrl = `${PUBLIC_CDN_BASE}/${objectKey}`;
  console.log(`uploaded ${objectKey}`);
  console.log(`public URL: ${imageUrl}`);
  return { imageUrl, objectKey };
}

async function uploadViaQrApi({ apiBase, token, menuId, filePath }) {
  const form = new FormData();
  const blob = new Blob([readFileSync(filePath)]);
  form.append("file", blob, path.basename(filePath));

  const response = await fetch(`${apiBase.replace(/\/$/, "")}/menu/${menuId}/products/images`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`qr-api upload failed ${response.status}: ${text}`);
  }
  const data = JSON.parse(text);
  console.log("qr-api upload:", data);
  return data;
}

function productToUpdateBody(product, imageUrl) {
  return {
    name: product.name,
    description: product.description ?? "",
    price: product.price,
    currency: product.currency,
    subCategoryId: product.subCategoryId,
    sortOrder: product.sortOrder,
    available: product.available,
    chefRecommended: product.chefRecommended ?? false,
    imageUrl,
    tagIds: (product.tags ?? []).map((t) => t.id),
    allergenIds: (product.allergens ?? []).map((a) => a.id),
    servesPeopleMin: product.servesPeopleMin ?? null,
    servesPeopleMax: product.servesPeopleMax ?? null,
    nutrition: product.nutrition ?? undefined,
    pairings: product.pairings ?? undefined,
    optionGroups: (product.optionGroups ?? []).map((group) => ({
      name: group.name,
      kind: group.kind,
      unit: group.unit,
      minSelect: group.minSelect,
      maxSelect: group.maxSelect,
      sortOrder: group.sortOrder,
      options: (group.options ?? []).map((opt) => ({
        name: opt.name,
        priceDelta: opt.priceDelta,
        available: opt.available,
        sortOrder: opt.sortOrder,
      })),
    })),
  };
}

async function linkProductImage({ apiBase, token, menuId, productId, imageUrl }) {
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/json" };
  const listRes = await fetch(`${apiBase.replace(/\/$/, "")}/menu/${menuId}/products`, { headers });
  if (!listRes.ok) {
    throw new Error(`Failed to load products: ${listRes.status}`);
  }
  const products = await listRes.json();
  const product = products.find((p) => String(p.productId) === String(productId));
  if (!product) {
    throw new Error(`Product ${productId} not found on menu ${menuId}`);
  }
  const body = productToUpdateBody(product, imageUrl);
  const putRes = await fetch(`${apiBase.replace(/\/$/, "")}/menu/products/${productId}`, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const putText = await putRes.text();
  if (!putRes.ok) {
    throw new Error(`Product update failed ${putRes.status}: ${putText}`);
  }
  console.log(`linked product ${productId} → ${imageUrl}`);
  return JSON.parse(putText);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.menuId || !args.file) {
    console.error(
      "Usage: --menu-id <id> --file <path> [--product-id <id>] [--name <object-file-name>]",
    );
    process.exit(1);
  }
  const filePath = path.resolve(args.file);
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }
  const fileName = args.name ?? path.basename(filePath);
  const apiBase = process.env.API_BASE_URL?.trim();
  const token = process.env.ACCESS_TOKEN?.trim();
  const filerBase = process.env.SEAWEED_FILER_URL?.trim();

  let imageUrl;
  let objectKey;

  if (token && apiBase) {
    const uploaded = await uploadViaQrApi({ apiBase, token, menuId: args.menuId, filePath });
    imageUrl = uploaded.imageUrl;
    objectKey = uploaded.objectKey;
  } else if (filerBase) {
    const uploaded = await uploadViaFiler({
      filerBase,
      menuId: args.menuId,
      filePath,
      fileName,
    });
    imageUrl = uploaded.imageUrl;
    objectKey = uploaded.objectKey;
  } else {
    console.error("Set ACCESS_TOKEN + API_BASE_URL (qr-api) or SEAWEED_FILER_URL (direct filer).");
    process.exit(1);
  }

  if (args.productId && token && apiBase) {
    await linkProductImage({
      apiBase,
      token,
      menuId: args.menuId,
      productId: args.productId,
      imageUrl,
    });
  } else if (args.productId) {
    console.warn(
      "Product not linked (needs ACCESS_TOKEN + API_BASE_URL). Set imageUrl manually:",
      imageUrl,
    );
  }

  console.log(JSON.stringify({ imageUrl, objectKey }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
