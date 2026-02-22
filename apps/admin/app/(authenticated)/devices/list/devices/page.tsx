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

function toActiveAtRange(
  activeAt: string[] | undefined
): [Date, Date] | undefined {
  if (!activeAt || activeAt.length !== 2) {
    return;
  }

  const [start, end] = activeAt;
  const startDate = new Date(start);
  const endDate = new Date(end);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return;
  }

  if (startDate > endDate) {
    return [endDate, startDate];
  }

  return [startDate, endDate];
}

export default async function DevicesPage({ searchParams }: PageProps) {
  const parsed = searchSchema.parse(await searchParams);
  const { page, size, activeAt, ...filter } = parsed;
  const normalizedFilter = { ...filter, activeAt: toActiveAtRange(activeAt) };

  const [devices, total, facets] = await Promise.all([
    listDevices({ page, size, ...normalizedFilter }),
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
