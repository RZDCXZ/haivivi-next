-- DropIndex
DROP INDEX "Wishlist_userId_idx";

-- AddForeignKey
ALTER TABLE "_ChatTopicToRole" ADD CONSTRAINT "_ChatTopicToRole_A_fkey" FOREIGN KEY ("A") REFERENCES "ChatTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ChatTopicToRole" ADD CONSTRAINT "_ChatTopicToRole_B_fkey" FOREIGN KEY ("B") REFERENCES "Role"("id") ON DELETE CASCADE ON UPDATE CASCADE;
