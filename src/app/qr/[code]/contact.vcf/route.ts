import { fetchPublicQr } from "@/lib/server/public-qr";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  // The scan was already counted when the card page opened.
  const result = await fetchPublicQr(code, false);
  if (result.status !== "ok" || result.qr.type !== "contact") {
    return new Response("QR bulunamadı", { status: 404 });
  }
  return new Response(result.qr.content, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contact.vcf"',
      "Cache-Control": "no-store",
    },
  });
}
