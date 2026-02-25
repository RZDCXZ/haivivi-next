import {
  countDevices,
  countFacets,
  groupDevices,
  listDevices,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import type { PageProps } from "@/types/page";
import { DevicesDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

export default async function DevicesPage({ searchParams }: PageProps) {
  const parsed = searchSchema.parse(await searchParams);
  const { page, size, activeAt, ...filter } = parsed;
  const normalizedFilter = { ...filter, activeAt };

  const listOptions = {
    include: { virtualDevice: true },
  } as const;

  const [devices, total, facets] = await Promise.all([
    listDevices({ page, size, ...normalizedFilter }, listOptions),
    countDevices(normalizedFilter),
    countFacets(normalizedFilter, ["state"], groupDevices),
  ]);

  return (
    <>
      <PageHeader title="设备" />
      <DevicesDataTable devices={devices} facets={facets} total={total} />
    </>
  );
}
