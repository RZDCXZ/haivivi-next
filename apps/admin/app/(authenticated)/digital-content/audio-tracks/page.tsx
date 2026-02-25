import {
  countAudioTracks,
  countFacets,
  groupAudioTracks,
  listAudioTracks,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { AudioTracksDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function AudioTracksPage({ searchParams }: PageProps) {
  const { page, size, q, tags, isPublished } = searchSchema.parse(
    await searchParams
  );

  const filter = { q, tags, isPublished };
  const listOptions = {
    include: { albums: true },
  } as const;

  const [tracks, total, facets] = await Promise.all([
    listAudioTracks({ page, size, ...filter }, listOptions),
    countAudioTracks(filter),
    countFacets(filter, ["tags", "isPublished"], groupAudioTracks),
  ]);

  return (
    <>
      <PageHeader title="曲库" />
      <AudioTracksDataTable facets={facets} total={total} tracks={tracks} />
    </>
  );
}
