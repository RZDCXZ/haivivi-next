/*
  Warnings:

  - Added the required column `animatorAvatar` to the `Character` table without a default value. This is not possible if the table is not empty.
  - Added the required column `animatorName` to the `Character` table without a default value. This is not possible if the table is not empty.
  - Added the required column `avatar` to the `Character` table without a default value. This is not possible if the table is not empty.
  - Added the required column `designerAvatar` to the `Character` table without a default value. This is not possible if the table is not empty.
  - Added the required column `designerName` to the `Character` table without a default value. This is not possible if the table is not empty.
  - Added the required column `intro` to the `Character` table without a default value. This is not possible if the table is not empty.
  - Added the required column `prompt` to the `Character` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "CharacterType" AS ENUM ('IP', 'CUSTOM');

-- CreateEnum
CREATE TYPE "CharacterGender" AS ENUM ('MALE', 'FEMALE', 'UNKNOWN');

-- AlterTable
ALTER TABLE "Character" ADD COLUMN     "advertiseAvatar" TEXT,
ADD COLUMN     "age" INTEGER DEFAULT 0,
ADD COLUMN     "animatorAvatar" TEXT NOT NULL,
ADD COLUMN     "animatorName" TEXT NOT NULL,
ADD COLUMN     "avatar" TEXT NOT NULL,
ADD COLUMN     "background" TEXT,
ADD COLUMN     "bgColor" TEXT,
ADD COLUMN     "customAge" TEXT,
ADD COLUMN     "designerAvatar" TEXT NOT NULL,
ADD COLUMN     "designerName" TEXT NOT NULL,
ADD COLUMN     "gender" "CharacterGender" NOT NULL DEFAULT 'UNKNOWN',
ADD COLUMN     "intro" TEXT NOT NULL,
ADD COLUMN     "isBuiltin" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isLayoutLarge" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isPublished" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "keywords" TEXT,
ADD COLUMN     "portrait" TEXT,
ADD COLUMN     "prompt" TEXT NOT NULL,
ADD COLUMN     "story" TEXT,
ADD COLUMN     "type" "CharacterType" NOT NULL DEFAULT 'IP';
