import { countPresetPrompts, listPresetPrompts } from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { PromptsDataTable } from "./components/data-table";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PromptsPage({ searchParams }: PageProps) {
  const rawSearchParams = await searchParams;

  // 解析分页参数
  const page = rawSearchParams.page
    ? Number.parseInt(rawSearchParams.page as string, 10)
    : 0;
  const size = rawSearchParams.size
    ? Number.parseInt(rawSearchParams.size as string, 10)
    : 10;
  const search = (rawSearchParams.search as string) || undefined;

  // 获取数据
  const [prompts, total] = await Promise.all([
    listPresetPrompts({
      page,
      size,
      search,
    }),
    countPresetPrompts({ search }),
  ]);

  return (
    <>
      <PageHeader title="预设提示词" />
      <PromptsDataTable prompts={prompts} total={total} />
    </>
  );
}
