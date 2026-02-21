import type { ActionResult } from "@repo/lib/action";
import { Switch } from "@repo/ui";
import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";

type PublishSwitchProps = {
  checked: boolean;
  onToggle: (checked: boolean) => Promise<ActionResult<unknown>>;
};

export function PublishSwitch({ checked, onToggle }: PublishSwitchProps) {
  const [isPending, startTransition] = useTransition();
  const [optimistic, setOptimistic] = useOptimistic(checked);

  function handleChange(next: boolean) {
    startTransition(async () => {
      setOptimistic(next);
      const result = await onToggle(next);
      if (result.success) {
        toast.success(next ? "上架成功" : "下架成功");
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
