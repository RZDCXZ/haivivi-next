import type { DeviceState } from "@repo/services/haivivi";
import { Badge, cn } from "@repo/ui";

import { stateColorClassNames, stateLabels } from "./constants";

type DeviceStateBadgeProps = {
  state: DeviceState;
};

export function DeviceStateBadge({ state }: DeviceStateBadgeProps) {
  return (
    <Badge
      className={cn(
        "h-[22px] w-14 rounded-md border-transparent px-2.5 py-0.5 font-semibold text-white",
        stateColorClassNames[state]
      )}
    >
      {stateLabels[state] ?? state}
    </Badge>
  );
}
