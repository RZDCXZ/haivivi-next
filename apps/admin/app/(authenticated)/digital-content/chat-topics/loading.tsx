import { PageSkeleton } from "@/components/page-skeleton";

export default function ChatTopicsLoading() {
  return (
    <PageSkeleton filterCount={2} hasSearch hasTitle rightButtonCount={4} />
  );
}
