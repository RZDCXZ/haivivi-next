import { countFeedbacks, listFeedbacks } from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { FeedbackDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function FeedbacklistPage({ searchParams }: PageProps) {
  const { page, size, search, createdAt } = searchSchema.parse(
    await searchParams
  );

  const [feedbacks, total] = await Promise.all([
    listFeedbacks({
      page,
      size,
      search,
      createdAt: createdAt as [string, string] | undefined,
    }),
    countFeedbacks({
      search,
      createdAt: createdAt as [string, string] | undefined,
    }),
  ]);

  return (
    <>
      <PageHeader title="不良信息反馈" />
      <FeedbackDataTable feedbacks={feedbacks} total={total} />
    </>
  );
}
