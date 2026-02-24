-- Voice: 与 platform-core 对齐（重命名 + 新增字段）

-- Rename column
ALTER TABLE "Voice" RENAME COLUMN "sampleVoice" TO "originalVoice";

-- New columns
ALTER TABLE "Voice" ADD COLUMN "showcaseAudioDurationMilliSec" INTEGER;
ALTER TABLE "Voice" ADD COLUMN "showcaseAudioWaveSamples" JSONB;
ALTER TABLE "Voice" ADD COLUMN "voicePrompts" JSONB;
