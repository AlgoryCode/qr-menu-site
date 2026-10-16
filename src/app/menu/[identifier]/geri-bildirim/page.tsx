import { redirectLegacyPublicMenuPanel } from "@/lib/public-menu-legacy-redirect";

export const dynamic = "force-dynamic";

export default async function LegacyPublicMenuFeedbackPage({
  params,
}: {
  params: Promise<{ identifier: string }>;
}) {
  const { identifier } = await params;
  redirectLegacyPublicMenuPanel(identifier, "feedback");
}
