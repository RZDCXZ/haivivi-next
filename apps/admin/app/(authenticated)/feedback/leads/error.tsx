"use client";

import { PageError } from "@/components/page-error";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function LeadsError({ error, reset }: ErrorProps) {
  return <PageError error={error} reset={reset} title="加载订阅邮箱时出错" />;
}
