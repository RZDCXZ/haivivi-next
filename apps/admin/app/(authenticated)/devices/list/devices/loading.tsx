import { PageSkeleton } from "@/components/page-skeleton";

export default function DevicesLoading() {
  return (
    <PageSkeleton filterCount={2} hasSearch hasTitle rightButtonCount={1} />
  );
}
