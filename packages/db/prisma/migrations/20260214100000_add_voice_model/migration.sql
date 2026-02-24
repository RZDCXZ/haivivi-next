-- 角色类型与性别枚举（与当前 schema 一致，一次建齐）
CREATE TYPE "CharacterType" AS ENUM ('IP', 'CUSTOM');
CREATE TYPE "CharacterGender" AS ENUM ('MALE', 'FEMALE', 'UNKNOWN');

-- 若存在则先删除（Voice 依赖 Character，故先删 Voice）
DROP TABLE IF EXISTS "Voice" CASCADE;
DROP TABLE IF EXISTS "Character" CASCADE;

-- 角色表（最终结构，含 20260218085402 的字段）
CREATE TABLE "Character" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "CharacterType" NOT NULL DEFAULT 'IP',
    "isBuiltin" BOOLEAN NOT NULL DEFAULT false,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "gender" "CharacterGender" NOT NULL DEFAULT 'UNKNOWN',
    "age" INTEGER DEFAULT 0,
    "customAge" TEXT,
    "intro" TEXT NOT NULL,
    "story" TEXT,
    "avatar" TEXT NOT NULL,
    "advertiseAvatar" TEXT,
    "portrait" TEXT,
    "background" TEXT,
    "isLayoutLarge" BOOLEAN NOT NULL DEFAULT false,
    "bgColor" TEXT,
    "keywords" TEXT,
    "prompt" TEXT NOT NULL,
    "designerName" TEXT NOT NULL,
    "designerAvatar" TEXT NOT NULL,
    "animatorName" TEXT NOT NULL,
    "animatorAvatar" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Character_type_idx" ON "Character"("type");
CREATE INDEX "Character_published_idx" ON "Character"("isPublished");

-- 声音生成状态枚举
CREATE TYPE "VoiceStatus" AS ENUM ('PENDING', 'GENERATING', 'READY', 'ERROR');

-- 声音表（若存在则已在上方删除；ttsModelId 关联 TtsModel.id）
CREATE TABLE "Voice" (
    "id" TEXT NOT NULL,
    "avatar" TEXT,
    "name" TEXT NOT NULL,
    "voicer" TEXT,
    "parameter" TEXT,
    "showcase" TEXT NOT NULL,
    "showcaseAudio" TEXT,
    "authorName" TEXT,
    "authorAvatarUrl" TEXT,
    "sampleVoice" TEXT,
    "externalModelId" TEXT,
    "characterId" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "status" "VoiceStatus" NOT NULL DEFAULT 'PENDING',
    "statusMessage" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "ttsModelId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Voice_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Voice_externalModelId_key" ON "Voice"("externalModelId");
CREATE INDEX "Voice_published_idx" ON "Voice"("published");
CREATE INDEX "Voice_characterId_idx" ON "Voice"("characterId");
CREATE INDEX "Voice_displayOrder_idx" ON "Voice"("displayOrder");
CREATE INDEX "Voice_ttsModelId_idx" ON "Voice"("ttsModelId");
CREATE INDEX "Voice_createdAt_idx" ON "Voice"("createdAt");

-- TTS 模型表
CREATE TABLE "TtsModel" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "vendor" TEXT NOT NULL,
    "driver" TEXT NOT NULL,
    "parameter" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TtsModel_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Voice" ADD CONSTRAINT "Voice_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Voice" ADD CONSTRAINT "Voice_ttsModelId_fkey" FOREIGN KEY ("ttsModelId") REFERENCES "TtsModel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
