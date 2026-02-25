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

const listOptions = {
  include: { tags: true, voices: true },
  count: {
    figurines: true,
    chatTopics: true,
    albums: true,
    podcasts: true,
    productSeries: true,
    triggers: true,
  },
} as const;

export default async function CharactersPage({ searchParams }: PageProps) {
  const { page, size, ...filter } = searchSchema.parse(await searchParams);

  const [data, total, facets] = await Promise.all([
    listCharacters({ page, size, ...filter }, listOptions),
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
