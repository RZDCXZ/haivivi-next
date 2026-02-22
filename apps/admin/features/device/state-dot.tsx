import type { DeviceState } from "@repo/services/haivivi";
import { cn } from "@repo/ui";

import { stateColorClassNames, stateLabels } from "./constants";

type DeviceStateDotProps = {
  state: DeviceState;
};

export function DeviceStateDot({ state }: DeviceStateDotProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          stateColorClassNames[state]
        )}
      />
      <span>{stateLabels[state] ?? state}</span>
    </span>
  );
}
