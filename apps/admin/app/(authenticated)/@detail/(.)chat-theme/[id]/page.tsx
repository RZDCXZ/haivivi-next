import { redirect } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ChatThemeDetailPage({ params }: PageProps) {
  const { id } = await params;
  redirect(`/chat-theme/${id}/info`);
}
