import {
  buildAlbumCountMap,
  countFacets,
  countSongs,
  groupSongs,
  listAlbums,
  listSongs,
} from "@repo/services/haivivi";
import { cache } from "react";

import { PageHeader } from "@/components/page-header";
import { SongsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

// 请求级缓存：同一次渲染中多次调用不会重复查询
const getCachedAlbums = cache(listAlbums);

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SongsPage({ searchParams }: PageProps) {
  const { page, size, q, tags, status } = searchSchema.parse(
    await searchParams
  );

  // 并行获取数据
  const filter = { q, tags, status };
  const [songs, total, facets, albums] = await Promise.all([
    listSongs({ page, size, ...filter }),
    countSongs(filter),
    countFacets(filter, ["tags", "status"], groupSongs),
    getCachedAlbums(),
  ]);

  const albumCountMap = buildAlbumCountMap(albums);

  return (
    <>
      <PageHeader title="曲库" />
      <SongsDataTable
        albumCountMap={albumCountMap}
        facets={facets}
        songs={songs}
        total={total}
      />
    </>
  );
}
