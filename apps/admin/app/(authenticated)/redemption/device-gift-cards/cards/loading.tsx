import { PageSkeleton } from "@/components/page-skeleton";

export default function DeviceGiftCardsLoading() {
  return (
    <PageSkeleton filterCount={1} hasSearch hasTitle rightButtonCount={1} />
  );
}
