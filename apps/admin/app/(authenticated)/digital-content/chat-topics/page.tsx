import {
  countChatTopics,
  countFacets,
  groupChatTopics,
  listChatTopics,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { ChatTopicsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ChatTopicsPage({ searchParams }: PageProps) {
  const { page, size, ...filter } = searchSchema.parse(await searchParams);

  const [data, total, facets] = await Promise.all([
    listChatTopics({ page, size, ...filter }),
    countChatTopics(filter),
    countFacets(filter, ["isPublished", "characters"], groupChatTopics),
  ]);

  return (
    <>
      <PageHeader title="聊天主题" />
      <ChatTopicsDataTable data={data} facets={facets} total={total} />
    </>
  );
}
