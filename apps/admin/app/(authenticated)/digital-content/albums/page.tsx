import {
  countAlbums,
  countFacets,
  groupAlbums,
  listAlbums,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { AlbumsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const listOptions = {
  include: { characters: true },
} as const;

export default async function AlbumsPage({ searchParams }: PageProps) {
  const { page, size, ...filter } = searchSchema.parse(await searchParams);

  const [data, total, facets] = await Promise.all([
    listAlbums({ page, size, ...filter }, listOptions),
    countAlbums(filter),
    countFacets(filter, ["isPublished", "characters"], groupAlbums),
  ]);

  return (
    <>
      <PageHeader title="专辑" />
      <AlbumsDataTable data={data} facets={facets} total={total} />
    </>
  );
}
