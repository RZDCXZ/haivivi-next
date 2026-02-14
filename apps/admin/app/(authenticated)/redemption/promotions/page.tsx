import {
  countFacets,
  countPromotions,
  groupPromotions,
  listPromotions,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { PromotionsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PromotionsPage({ searchParams }: PageProps) {
  const { page, size, q, type, gtmTag } = searchSchema.parse(
    await searchParams
  );

  // 获取数据
  const filter = { q, type, gtmTag };
  const [promotions, total, facets] = await Promise.all([
    listPromotions({ page, size, ...filter }),
    countPromotions(filter),
    countFacets(filter, ["type", "gtmTag"], groupPromotions),
  ]);

  return (
    <>
      <PageHeader title="促销" />
      <PromotionsDataTable
        facets={facets}
        promotions={promotions}
        total={total}
      />
    </>
  );
}
