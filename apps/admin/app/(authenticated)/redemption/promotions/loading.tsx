import { PageSkeleton } from "@/components/page-skeleton";

export default function PromotionsLoading() {
  return (
    <PageSkeleton filterCount={3} hasSearch hasTitle rightButtonCount={4} />
  );
}
