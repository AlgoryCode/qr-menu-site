import { redirectLegacyPublicMenuPanel } from "@/lib/public-menu-legacy-redirect";

export const dynamic = "force-dynamic";

export default async function LegacyPublicMenuReservationPage({
  params,
}: {
  params: Promise<{ identifier: string }>;
}) {
  const { identifier } = await params;
  redirectLegacyPublicMenuPanel(identifier, "reservation");
}
