import { renderPublicMenuSatellite } from "@/lib/public-menu-page";

export const dynamic = "force-dynamic";

export default async function PublicMenuFeedbackPage({
  params,
}: {
  params: Promise<{ identifier: string }>;
}) {
  const { identifier } = await params;
  return renderPublicMenuSatellite(identifier, "feedback");
}
