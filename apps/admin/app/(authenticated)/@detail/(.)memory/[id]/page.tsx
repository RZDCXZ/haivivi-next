import { redirect } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function MemoryDetailPage({ params }: PageProps) {
  const { id } = await params;
  redirect(`/memory/${id}/info`);
}
