"use client";

import { PageError } from "@/components/page-error";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function PromptsError({ error, reset }: ErrorProps) {
  return <PageError error={error} reset={reset} title="加载预设提示词时出错" />;
}
