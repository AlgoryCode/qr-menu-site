import { readFile, stat } from "fs/promises";
import path from "path";

import { getMenuThemeCatalogEntryByCode } from "@/themes/catalog";

const MIME_BY_EXT: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  svg: "image/svg+xml",
  webp: "image/webp",
  gif: "image/gif",
};

export async function readThemePublicFile(relativeFromPublic: string): Promise<Buffer | null> {
  const normalized = relativeFromPublic.replace(/^\/+/, "").replace(/\.\./g, "");
  if (!normalized) return null;
  const filePath = path.join(process.cwd(), "public", normalized);
  const info = await stat(filePath).catch(() => null);
  if (!info?.isFile()) return null;
  return readFile(filePath);
}

export function contentTypeForThemeFile(fileName: string): string {
  const ext = path.extname(fileName).slice(1).toLowerCase();
  return MIME_BY_EXT[ext] ?? "application/octet-stream";
}

/** Legacy `/menu/menu-assets/themes/{code}/v1/{file}` and `/themes/{tier}/{code}/{file}`. */
export async function resolveThemePublicFilePaths(themeCode: string, fileName: string): Promise<string[]> {
  const code = themeCode.trim();
  const file = fileName.replace(/^\/+/, "");
  if (!code || !file || file.includes("..")) return [];

  const entry = getMenuThemeCatalogEntryByCode(code);
  const tier = entry?.tier ?? "free";
  return [
    `menu/menu-assets/themes/${code}/v1/${file}`,
    `themes/${tier}/${code}/${file}`,
    `themes/${code}/v1/${file}`,
  ];
}
