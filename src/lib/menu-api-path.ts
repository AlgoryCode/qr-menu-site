export function menuApiPath(path: string): string {
  const prefix = (process.env.MENU_API_PREFIX ?? "").trim().replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${prefix}${suffix}`;
}
