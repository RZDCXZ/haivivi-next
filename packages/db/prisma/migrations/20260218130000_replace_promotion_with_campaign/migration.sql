-- 用 Campaign 替换 Promotion：删除 Promotion 表，并创建 Campaign 表及枚举
DROP TABLE IF EXISTS "Promotion";

-- CreateEnum
CREATE TYPE "CampaignType" AS ENUM ('MEMBERSHIP_DURATION', 'FIGURINE');

-- CreateEnum
CREATE TYPE "GtmTag" AS ENUM ('ORDINARY', 'FOUNDER', 'PIONEER');

-- CreateTable
CREATE TABLE "Campaign" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "CampaignType" NOT NULL,
    "figurineId" TEXT,
    "quantity" INTEGER NOT NULL,
    "gtmTag" "GtmTag",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_figurineId_fkey" FOREIGN KEY ("figurineId") REFERENCES "Figurine"("id") ON DELETE SET NULL ON UPDATE CASCADE;
