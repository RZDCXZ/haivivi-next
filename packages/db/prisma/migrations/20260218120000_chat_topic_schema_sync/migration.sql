-- 聊天主题按 schema 补齐字段：切换语、头像、广告头像、封面图、主题颜色；image 改为 avatar

-- 1. 新增列（若不存在）
ALTER TABLE "ChatTopic" ADD COLUMN IF NOT EXISTS "switchPrompt" TEXT;
ALTER TABLE "ChatTopic" ADD COLUMN IF NOT EXISTS "advertiseAvatar" TEXT;
ALTER TABLE "ChatTopic" ADD COLUMN IF NOT EXISTS "cover" TEXT;
ALTER TABLE "ChatTopic" ADD COLUMN IF NOT EXISTS "themeColor" TEXT;

-- 2. 若存在 image 列且无 avatar 列，则重命名
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'ChatTopic' AND column_name = 'image')
     AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'ChatTopic' AND column_name = 'avatar') THEN
    ALTER TABLE "ChatTopic" RENAME COLUMN "image" TO "avatar";
  END IF;
END $$;

-- 3. 若尚无 avatar 列则添加（不应出现，仅兜底）
ALTER TABLE "ChatTopic" ADD COLUMN IF NOT EXISTS "avatar" TEXT;

-- 4. 保证 avatar、prompt 非空（先填默认再设 NOT NULL）
UPDATE "ChatTopic" SET "avatar" = COALESCE("avatar", '') WHERE "avatar" IS NULL;
UPDATE "ChatTopic" SET "prompt" = COALESCE("prompt", '') WHERE "prompt" IS NULL;
ALTER TABLE "ChatTopic" ALTER COLUMN "avatar" SET NOT NULL;
ALTER TABLE "ChatTopic" ALTER COLUMN "prompt" SET NOT NULL;
