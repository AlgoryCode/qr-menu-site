import { NextResponse } from "next/server";

import { buildHealthReport, healthHttpStatus } from "@/lib/health";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const deep = new URL(request.url).searchParams.get("deep") === "1";
  const report = await buildHealthReport({ deep });
  return NextResponse.json(report, {
    status: healthHttpStatus(report, deep),
    headers: { "Cache-Control": "no-store" },
  });
}
