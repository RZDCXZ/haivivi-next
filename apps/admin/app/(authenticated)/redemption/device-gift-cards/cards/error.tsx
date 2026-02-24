"use client";

import { PageError } from "@/components/page-error";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DeviceGiftCardsError({ error, reset }: ErrorProps) {
  return (
    <PageError error={error} reset={reset} title="加载设备礼品卡列表时出错" />
  );
}
