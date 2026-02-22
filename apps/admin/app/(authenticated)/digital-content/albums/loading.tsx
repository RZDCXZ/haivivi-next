import { PageSkeleton } from "@/components/page-skeleton";

export default function AlbumsLoading() {
  return (
    <PageSkeleton filterCount={2} hasSearch hasTitle rightButtonCount={4} />
  );
}
