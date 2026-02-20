-- 创建曲库表 AudioTrack
CREATE TABLE IF NOT EXISTS "AudioTrack" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "artist" TEXT NOT NULL,
    "tags" TEXT[],
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AudioTrack_pkey" PRIMARY KEY ("id")
);

-- 用 AudioTrack 替换 Song：删除 Song 表
DROP TABLE IF EXISTS "Song";

-- 专辑表：曲目 ID 字段由 songs 改为 audioTracks（若仍存在则重命名，可重复执行）
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'Album' AND column_name = 'songs'
  ) THEN
    ALTER TABLE "Album" RENAME COLUMN "songs" TO "audioTracks";
  END IF;
END $$;
