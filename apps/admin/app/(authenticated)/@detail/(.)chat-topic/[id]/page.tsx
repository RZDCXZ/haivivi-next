import { redirect } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ChatTopicDetailPage({ params }: PageProps) {
  const { id } = await params;
  redirect(`/chat-topic/${id}/info`);
}
