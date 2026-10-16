import { NextResponse, type NextRequest } from "next/server";

const PASS_PREFIXES = ["/menu/", "/menu-assets", "/api", "/_next", "/themes", "/health"];

function isPublicMenuSlugPath(pathname: string) {
  return /^\/[^/]+\/menu(?:\/|$)/.test(pathname);
}

export function middleware(request: NextRequest) {
  if (process.env.MENU_PUBLIC_PATH_STRIP !== "1") {
    return NextResponse.next();
  }
  const { pathname } = request.nextUrl;
  if (pathname === "/" || pathname === "/menu") {
    return NextResponse.next();
  }
  if (isPublicMenuSlugPath(pathname)) {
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
