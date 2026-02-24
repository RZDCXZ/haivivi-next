"use client";

import { PageError } from "@/components/page-error";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function CharactersError({ error, reset }: ErrorProps) {
  return <PageError error={error} reset={reset} title="加载角色时出错" />;
}
