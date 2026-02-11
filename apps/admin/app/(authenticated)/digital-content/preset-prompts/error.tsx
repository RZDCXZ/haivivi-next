"use client";

import { Button } from "@repo/ui";
import { AlertCircleIcon } from "lucide-react";
import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function PromptsError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // 可以在这里记录错误到日志服务
    console.error("Prompts page error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <AlertCircleIcon className="h-12 w-12 text-destructive" />
      <div className="text-center">
        <h2 className="font-semibold text-lg">加载预设提示词时出错</h2>
        <p className="mt-1 text-muted-foreground text-sm">
          {error.message || "请稍后重试或联系管理员"}
        </p>
      </div>
      <Button onClick={reset} variant="outline">
        重新加载
      </Button>
    </div>
  );
}
