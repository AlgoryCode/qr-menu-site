import {
  redirectLegacyPublicMenuEntry,
} from "@/lib/public-menu-legacy-redirect";

export const dynamic = "force-dynamic";

export default async function LegacyPublicMenuEntryPage({
  params,
  searchParams,
}: {
  params: Promise<{ identifier: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { identifier } = await params;
  const query = await searchParams;
  redirectLegacyPublicMenuEntry(identifier, query);
}
