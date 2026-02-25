import {
  countFacets,
  countFigurines,
  groupFigurines,
  listFigurines,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import type { PageProps } from "@/types/page";
import { FigurineDataTable } from "./components/table";
import { searchSchema } from "./schema";

const listOptions = {
  include: { character: true },
} as const;

export default async function FigurinesPage({ searchParams }: PageProps) {
  const { page, size, ...filter } = searchSchema.parse(await searchParams);

  const [data, total, facets] = await Promise.all([
    listFigurines({ page, size, ...filter }, listOptions),
    countFigurines(filter),
    countFacets(filter, ["characterId"], groupFigurines),
  ]);

  return (
    <>
      <PageHeader title="小塑像" />
      <FigurineDataTable data={data} facets={facets} total={total} />
    </>
  );
}
