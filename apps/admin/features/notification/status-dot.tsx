import type { NotificationStatus } from "@repo/services/haivivi";
import { cn } from "@repo/ui";

import { statusColorClassNames, statusLabels } from "./constants";

type NotificationStatusDotProps = {
  status: NotificationStatus;
};

export function NotificationStatusDot({ status }: NotificationStatusDotProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          statusColorClassNames[status]
        )}
      />
      <span>{statusLabels[status] ?? status}</span>
    </span>
  );
}
