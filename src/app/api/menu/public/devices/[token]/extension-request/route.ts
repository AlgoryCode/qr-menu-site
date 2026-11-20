import { proxyDevicePublic } from "@/lib/server/device-public-proxy";

export const dynamic = "force-dynamic";

export async function POST(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  return proxyDevicePublic(request, token, "/extension-request");
}
