import {
  loadPublicMenuPage,
  PublicMenuUnavailableOrCatalog,
} from "@/lib/public-menu-page";
import { firstSearchParam } from "@/lib/public-menu-paths";

export const dynamic = "force-dynamic";

export default async function PublicMenuContentPage({
  params,
  searchParams,
}: {
  params: Promise<{ identifier: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { identifier } = await params;
  const query = await searchParams;
  const result = await loadPublicMenuPage(identifier, firstSearchParam(query.t));
  return <PublicMenuUnavailableOrCatalog result={result} />;
}
