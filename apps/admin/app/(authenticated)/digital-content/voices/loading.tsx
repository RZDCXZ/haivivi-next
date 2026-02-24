import { PageSkeleton } from "@/components/page-skeleton";

export default function VoicesLoading() {
  return (
    <PageSkeleton
      columns={8}
      filterCount={2}
      hasSearch
      hasTitle
      rightButtonCount={3}
    />
  );
}
