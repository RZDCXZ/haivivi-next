import {
  countNotifications,
  countNotificationsByStatus,
  listNotifications,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { NotificationsDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function NotificationsPage({ searchParams }: PageProps) {
  const { page, size, q, status, sentAt } = searchSchema.parse(
    await searchParams
  );

  const filter = {
    q,
    status,
    sentAtFrom: sentAt?.at(0),
    sentAtTo: sentAt?.at(1),
  };

  const [notifications, total, statusFacets] = await Promise.all([
    listNotifications({ page, size, ...filter }),
    countNotifications(filter),
    countNotificationsByStatus(filter),
  ]);

  const facets = { status: statusFacets };

  return (
    <>
      <PageHeader title="通知" />
      <NotificationsDataTable
        facets={facets}
        notifications={notifications}
        total={total}
      />
    </>
  );
}
