import { getVoice } from "@repo/services/haivivi";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { notFound } from "next/navigation";

import { DetailLink } from "../../../components";

type PageProps = {
  params: Promise<{ id: string }>;
};

const STATUS_LABEL: Record<string, string> = {
  PENDING: "未开始",
  GENERATING: "生成中",
  READY: "就绪",
  ERROR: "生成失败",
};

export default async function VoiceInfoPage({ params }: PageProps) {
  const { id } = await params;
  const voice = await getVoice(id, { include: { character: true } });

  if (!voice) {
    notFound();
  }

  const character = voice.character;

  return (
    <Card>
      <CardHeader>
        <CardTitle>基本信息</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div>
            <div className="text-muted-foreground text-sm">声音 ID</div>
            <div className="font-medium">{voice.id}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">名称</div>
            <div className="font-medium">{voice.name}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">状态</div>
            <div className="font-medium">
              {STATUS_LABEL[voice.status] ?? voice.status}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">是否上架</div>
            <div className="font-medium">{voice.published ? "是" : "否"}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">关联角色</div>
            <div className="font-medium">
              {character ? (
                <DetailLink
                  className="text-primary hover:underline"
                  href={`/character/${character.id}/info`}
                >
                  {character.name}
                </DetailLink>
              ) : (
                "--"
              )}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">配音员</div>
            <div className="font-medium">{voice.voicer ?? "--"}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">作者</div>
            <div className="font-medium">{voice.authorName ?? "--"}</div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">创建时间</div>
            <div className="font-medium">
              {voice.createdAt instanceof Date
                ? voice.createdAt.toLocaleString("zh-CN")
                : "--"}
            </div>
          </div>
        </div>
        {voice.statusMessage ? (
          <div>
            <div className="text-muted-foreground text-sm">状态说明</div>
            <div className="font-medium text-destructive">
              {voice.statusMessage}
            </div>
          </div>
        ) : null}
        <div>
          <div className="text-muted-foreground text-sm">演示文案</div>
          <div className="mt-1 rounded border bg-muted/30 px-3 py-2 text-sm">
            {voice.showcase}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
