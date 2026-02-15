-- DropColumn: remove palid from User
ALTER TABLE "User" DROP COLUMN IF EXISTS "palid";

-- AlterColumn: remove default cuid() from User.id
ALTER TABLE "User" ALTER COLUMN "id" DROP DEFAULT;

-- AddForeignKey: Wishlist.userId -> User.id
ALTER TABLE "Wishlist" ADD CONSTRAINT "Wishlist_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey: Promotion.figurineId -> Figurine.id
ALTER TABLE "Promotion" ADD CONSTRAINT "Promotion_figurineId_fkey" FOREIGN KEY ("figurineId") REFERENCES "Figurine"("id") ON DELETE SET NULL ON UPDATE CASCADE;
