import { countPresetPrompts, listPresetPrompts } from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { PromptsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PromptsPage({ searchParams }: PageProps) {
  const { page, size, q } = searchSchema.parse(await searchParams);

  // 获取数据
  const [prompts, total] = await Promise.all([
    listPresetPrompts({ page, size, q }),
    countPresetPrompts({ q }),
  ]);

  return (
    <>
      <PageHeader title="预设提示词" />
      <PromptsDataTable prompts={prompts} total={total} />
    </>
  );
}
