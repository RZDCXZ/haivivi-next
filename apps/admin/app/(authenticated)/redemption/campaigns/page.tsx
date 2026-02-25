import {
  countCampaigns,
  countFacets,
  groupCampaigns,
  listCampaigns,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { CampaignsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CampaignsPage({ searchParams }: PageProps) {
  const { page, size, q, type, gtmTag } = searchSchema.parse(
    await searchParams
  );

  const filter = { q, type, gtmTag };
  const listOptions = {
    include: { figurine: true },
  } as const;

  const [campaigns, total, facets] = await Promise.all([
    listCampaigns({ page, size, ...filter }, listOptions),
    countCampaigns(filter),
    countFacets(filter, ["type", "gtmTag"], groupCampaigns),
  ]);

  return (
    <>
      <PageHeader title="促销" />
      <CampaignsDataTable campaigns={campaigns} facets={facets} total={total} />
    </>
  );
}
