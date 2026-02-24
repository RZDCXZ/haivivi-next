import {
  countCharacters,
  countFacets,
  groupCharacters,
  listCharacters,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { CharactersDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CharactersPage({ searchParams }: PageProps) {
  const { page, size, ...filter } = searchSchema.parse(await searchParams);

  const [data, total, facets] = await Promise.all([
    listCharacters({ page, size, ...filter }),
    countCharacters(filter),
    countFacets(filter, ["type", "isPublished"], groupCharacters),
  ]);

  return (
    <>
      <PageHeader title="角色" />
      <CharactersDataTable data={data} facets={facets} total={total} />
    </>
  );
}
