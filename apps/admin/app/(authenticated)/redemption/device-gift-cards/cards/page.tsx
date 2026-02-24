import {
  countDeviceGiftCards,
  countFacets,
  groupDeviceGiftCards,
  listDeviceGiftCards,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import type { PageProps } from "@/types/page";
import { DeviceGiftCardsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

export default async function DeviceGiftCardsPage({ searchParams }: PageProps) {
  const parsed = searchSchema.parse(await searchParams);
  const { page, size, expireAt, createdAt, ...filter } = parsed;

  const normalizedFilter = {
    ...filter,
    expireAt,
    createdAt,
  };

  const [deviceGiftCards, total, facets] = await Promise.all([
    listDeviceGiftCards({ page, size, ...normalizedFilter }),
    countDeviceGiftCards(normalizedFilter),
    countFacets(normalizedFilter, ["campaignId"], groupDeviceGiftCards),
  ]);

  return (
    <>
      <PageHeader title="设备礼品卡" />
      <DeviceGiftCardsDataTable
        deviceGiftCards={deviceGiftCards}
        facets={facets}
        total={total}
      />
    </>
  );
}
