/*
  Warnings:

  - Added the required column `cover` to the `Album` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Album" ADD COLUMN     "cover" TEXT NOT NULL,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "suitableAge" TEXT;

-- DropEnum
DROP TYPE "ShelfStatus";
