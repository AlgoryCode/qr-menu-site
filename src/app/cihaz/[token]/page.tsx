import type { Metadata } from "next";

import { DeviceStatusView } from "./device-status-view";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cihaz durumu | AlgoryQR",
  description: "Oyun ve cihaz oturumunuzun süresi ve tutarı.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function DeviceStatusPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <DeviceStatusView token={token} />;
}
