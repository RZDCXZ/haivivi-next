/*
  Warnings:

  - You are about to drop the `Language` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PresetPromptTranslation` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `content` to the `PresetPrompt` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `PresetPrompt` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PresetPrompt" ADD COLUMN     "content" TEXT NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL;

-- DropTable
DROP TABLE "Language";

-- DropTable
DROP TABLE "PresetPromptTranslation";

-- CreateTable
CREATE TABLE "Page" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Page_pkey" PRIMARY KEY ("id")
);
