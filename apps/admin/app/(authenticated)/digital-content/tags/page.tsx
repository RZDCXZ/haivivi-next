import { countTags, listTags } from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { TagsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function TagsPage({ searchParams }: PageProps) {
  const { page, size, q } = searchSchema.parse(await searchParams);

  // 获取数据
  const [tags, total] = await Promise.all([
    listTags({ page, size, q }),
    countTags({ q }),
  ]);

  return (
    <>
      <PageHeader title="标签" />
      <TagsDataTable tags={tags} total={total} />
    </>
  );
}
