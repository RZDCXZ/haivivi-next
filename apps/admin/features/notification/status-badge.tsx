import type { NotificationStatus } from "@repo/services/haivivi";
import { Badge } from "@repo/ui";

import { statusClassNames, statusLabels } from "./constants";

type NotificationStatusBadgeProps = {
  status: NotificationStatus;
};

export function NotificationStatusBadge({
  status,
}: NotificationStatusBadgeProps) {
  return (
    <Badge
      className={`w-14 justify-center rounded-md border-0 ${statusClassNames[status]}`}
    >
      {statusLabels[status] ?? status}
    </Badge>
  );
}
