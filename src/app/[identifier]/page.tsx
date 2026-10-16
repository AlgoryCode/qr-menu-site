import {
  loadPublicMenuPage,
  PublicMenuUnavailableOrHub,
} from "@/lib/public-menu-page";
import { firstSearchParam } from "@/lib/public-menu-paths";

export const dynamic = "force-dynamic";

export default async function PublicMenuHubPage({
  params,
  searchParams,
}: {
  params: Promise<{ identifier: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { identifier } = await params;
  const query = await searchParams;
  const tableToken = firstSearchParam(query.t);
  const result = await loadPublicMenuPage(identifier, tableToken);
  return <PublicMenuUnavailableOrHub result={result} tableToken={tableToken} />;
}
