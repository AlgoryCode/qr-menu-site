import { redirect } from "next/navigation";

import {
  loadPublicMenuPage,
  PublicMenuUnavailableOrCatalog,
} from "@/lib/public-menu-page";
import { buildPublicMenuContentPath, firstSearchParam } from "@/lib/public-menu-paths";

export const dynamic = "force-dynamic";

export default async function PublicMenuEntryPage({
  params,
  searchParams,
}: {
  params: Promise<{ identifier: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { identifier } = await params;
  const query = await searchParams;
  const tableToken = firstSearchParam(query.t);
  if (tableToken) {
    redirect(buildPublicMenuContentPath(identifier, { tableToken }));
  }
  const result = await loadPublicMenuPage(identifier);
  return <PublicMenuUnavailableOrCatalog result={result} />;
}
