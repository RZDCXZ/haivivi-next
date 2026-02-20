-- 用 Character 替换 Role：创建 ChatTopic-Character 多对多表，删除旧 Role 相关表
-- 使用 IF EXISTS / IF NOT EXISTS 便于在已部分迁移的库上幂等执行

-- 若存在旧命名关联表则先删除（Prisma 实际生成表名为 _CharacterToChatTopic）
DROP TABLE IF EXISTS "_ChatTopicToCharacter";

-- 创建 Prisma 隐式多对多表（模型名按字母序：Character, ChatTopic）
CREATE TABLE IF NOT EXISTS "_CharacterToChatTopic" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CharacterToChatTopic_AB_pkey" PRIMARY KEY ("A","B")
);

CREATE INDEX IF NOT EXISTS "_CharacterToChatTopic_B_index" ON "_CharacterToChatTopic"("B");

ALTER TABLE "_CharacterToChatTopic" DROP CONSTRAINT IF EXISTS "_CharacterToChatTopic_A_fkey";
ALTER TABLE "_CharacterToChatTopic" DROP CONSTRAINT IF EXISTS "_CharacterToChatTopic_B_fkey";
ALTER TABLE "_CharacterToChatTopic" ADD CONSTRAINT "_CharacterToChatTopic_A_fkey" FOREIGN KEY ("A") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_CharacterToChatTopic" ADD CONSTRAINT "_CharacterToChatTopic_B_fkey" FOREIGN KEY ("B") REFERENCES "ChatTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- 删除旧角色关联与 Role 表
DROP TABLE IF EXISTS "_ChatTopicToRole";
DROP TABLE IF EXISTS "Role";
