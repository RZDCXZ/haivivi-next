import { countLeads, listLeads } from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { LeadsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LeadsPage({ searchParams }: PageProps) {
  const { page, size, q, createdAt } = searchSchema.parse(await searchParams);

  const filter = {
    q,
    createdAt: createdAt as [string, string] | undefined,
  };

  const [data, total] = await Promise.all([
    listLeads({ page, size, ...filter }),
    countLeads(filter),
  ]);

  return (
    <>
      <PageHeader title="订阅邮箱" />
      <LeadsDataTable data={data} total={total} />
    </>
  );
}
