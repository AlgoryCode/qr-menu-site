import { NextResponse } from "next/server";

import {
  contentTypeForThemeFile,
  readThemePublicFile,
  resolveThemePublicFilePaths,
} from "@/lib/theme-public-file";

type RouteContext = {
  params: Promise<{ tier: string; code: string; file: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { code, file } = await context.params;
  const candidates = await resolveThemePublicFilePaths(code, file);
  for (const relative of candidates) {
    const bytes = await readThemePublicFile(relative);
    if (bytes) {
      return new NextResponse(new Uint8Array(bytes), {
        headers: {
          "Content-Type": contentTypeForThemeFile(file),
          "Cache-Control": "public, max-age=86400, immutable",
        },
      });
    }
  }
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
