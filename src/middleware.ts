import { NextResponse, type NextRequest } from "next/server";

const PASS_PREFIXES = ["/menu/", "/menu-assets", "/api", "/_next", "/themes", "/health", "/qr/", "/cihaz/"];

const RESERVED_ROOT_SEGMENTS = new Set([
  "qr",
  "menu",
  "api",
  "themes",
  "health",
  "menu-assets",
  "apple-icon.png",
  "icon.png",
]);

function isPublicMenuSlugPath(pathname: string) {
  return /^\/[^/]+\/menu(?:\/|$)/.test(pathname);
}

function isPublicMenuLandingPath(pathname: string) {
  const match = pathname.match(/^\/([^/]+)$/);
  if (!match) return false;
  return !RESERVED_ROOT_SEGMENTS.has(match[1].toLowerCase());
}

export function middleware(request: NextRequest) {
  if (process.env.MENU_PUBLIC_PATH_STRIP !== "1") {
    return NextResponse.next();
  }
  const { pathname } = request.nextUrl;
  if (pathname === "/" || pathname === "/menu") {
    return NextResponse.next();
  }
  if (isPublicMenuSlugPath(pathname) || isPublicMenuLandingPath(pathname)) {
    return NextResponse.next();
  }
  if (PASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = `/menu${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
