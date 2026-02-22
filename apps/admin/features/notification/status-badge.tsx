import type { NotificationStatus } from "@repo/services/haivivi";
import { Badge, cn } from "@repo/ui";

import { statusColorClassNames, statusLabels } from "./constants";

type NotificationStatusBadgeProps = {
  status: NotificationStatus;
};

export function NotificationStatusBadge({
  status,
}: NotificationStatusBadgeProps) {
  return (
    <Badge
      className={cn(
        "w-14 justify-center rounded-md border-transparent text-white",
        statusColorClassNames[status]
      )}
    >
      {statusLabels[status] ?? status}
    </Badge>
  );
}
