import { PageSkeleton } from "@/components/page-skeleton";

export default function LeadsLoading() {
  return (
    <PageSkeleton filterCount={1} hasSearch hasTitle rightButtonCount={3} />
  );
}
