import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "qr-menu-site",
    timestamp: new Date().toISOString(),
  });
}
