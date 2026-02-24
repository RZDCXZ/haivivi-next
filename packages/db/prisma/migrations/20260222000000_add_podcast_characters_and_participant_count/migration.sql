-- AlterTable
ALTER TABLE "Podcast"
ADD COLUMN "participantCount" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "_CharacterToPodcast" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_CharacterToPodcast_AB_unique" ON "_CharacterToPodcast"("A", "B");

-- CreateIndex
CREATE INDEX "_CharacterToPodcast_B_index" ON "_CharacterToPodcast"("B");

-- AddForeignKey
ALTER TABLE "_CharacterToPodcast" ADD CONSTRAINT "_CharacterToPodcast_A_fkey" FOREIGN KEY ("A") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CharacterToPodcast" ADD CONSTRAINT "_CharacterToPodcast_B_fkey" FOREIGN KEY ("B") REFERENCES "Podcast"("id") ON DELETE CASCADE ON UPDATE CASCADE;
