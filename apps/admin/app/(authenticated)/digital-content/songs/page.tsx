import {
  countFacets,
  countSongs,
  groupSongs,
  listSongs,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { SongsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SongsPage({ searchParams }: PageProps) {
  const { page, size, q, tags, status } = searchSchema.parse(
    await searchParams
  );

  // 并行获取数据
  const filter = { q, tags, status };
  const [songs, total, facets] = await Promise.all([
    listSongs({ page, size, ...filter, include: { albums: true } }),
    countSongs(filter),
    countFacets(filter, ["tags", "status"], groupSongs),
  ]);

  return (
    <>
      <PageHeader title="曲库" />
      <SongsDataTable facets={facets} songs={songs} total={total} />
    </>
  );
}
