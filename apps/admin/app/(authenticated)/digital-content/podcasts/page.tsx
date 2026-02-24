import {
  countFacets,
  countPodcasts,
  groupPodcasts,
  listPodcasts,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { PodcastsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PodcastsPage({ searchParams }: PageProps) {
  const { page, size, ...filter } = searchSchema.parse(await searchParams);

  const [podcasts, total, facets] = await Promise.all([
    listPodcasts({ page, size, ...filter, include: { characters: true } }),
    countPodcasts(filter),
    countFacets(filter, ["isPublished", "characters"], groupPodcasts),
  ]);

  return (
    <>
      <PageHeader title="播客" />
      <PodcastsDataTable facets={facets} podcasts={podcasts} total={total} />
    </>
  );
}
