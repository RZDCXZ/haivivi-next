/*
  Warnings:

  - Added the required column `characterId` to the `Figurine` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Figurine" ADD COLUMN     "characterId" TEXT NOT NULL,
ADD COLUMN     "isBuiltin" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "Character" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Figurine" ADD CONSTRAINT "Figurine_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
