import type { ActionResult } from "@repo/lib/action";
import { Switch } from "@repo/ui";
import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";

type ActiveSwitchProps = {
  checked: boolean;
  onToggle: (checked: boolean) => Promise<ActionResult<unknown>>;
};

export function ActiveSwitch({ checked, onToggle }: ActiveSwitchProps) {
  const [isPending, startTransition] = useTransition();
  const [optimistic, setOptimistic] = useOptimistic(checked);

  function handleChange(next: boolean) {
    startTransition(async () => {
      setOptimistic(next);
      const result = await onToggle(next);
      if (result.success) {
        toast.success(next ? "已启用" : "已停用");
      } else {
        toast.error(result.error.message);
      }
    });
  }

  return (
    <Switch
      checked={optimistic}
      disabled={isPending}
      onCheckedChange={handleChange}
    />
  );
}
