-- CreateEnum
CREATE TYPE "DeviceState" AS ENUM ('SHUTTING_DOWN', 'SLEEPING', 'RESETTING', 'READY', 'RECORDING', 'WATTING_RESPONSE', 'PLAYING_AUDIO', 'IN_CALL');

-- CreateEnum
CREATE TYPE "DeviceAbnormalState" AS ENUM ('NO_ABNORMAL', 'REFUNDED_NO_RECEIVED', 'REFUND_ONLY', 'ABNORMAL_SHIPPING', 'PENDING_SHIPMENT', 'IN_USE_AFTER_DESTRUCTION', 'ACTIVED_BEFORE_SHIPPING', 'ACTIVED_AFTER_DESTRUCTION');

-- CreateEnum
CREATE TYPE "DeviceSaleState" AS ENUM ('WAITING', 'SHIPPED', 'RETURNED', 'DESTROYED', 'UNSPECIFIED');

-- CreateEnum
CREATE TYPE "DeviceStockState" AS ENUM ('STOCK_OUT', 'IN_STOCK');

-- CreateTable
CREATE TABLE "Device" (
    "id" TEXT NOT NULL,
    "sn" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "eid" TEXT NOT NULL,
    "mfr" TEXT NOT NULL,
    "seller" TEXT NOT NULL,
    "mfrWeek" TEXT NOT NULL,
    "guaranteeDays" INTEGER NOT NULL,
    "saleState" "DeviceSaleState" NOT NULL,
    "stockState" "DeviceStockState" NOT NULL,
    "salesOrderNo" TEXT NOT NULL,
    "activateIp" TEXT,
    "activateCity" TEXT,
    "activeAt" TIMESTAMP(3),
    "state" "DeviceState" NOT NULL,
    "lastSeenAt" TIMESTAMP(3),
    "destroyAt" TIMESTAMP(3),
    "abnormalState" "DeviceAbnormalState",
    "imei" TEXT NOT NULL,
    "virtualDeviceId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Device_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VirtualDevice" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "child" JSONB,
    "avatar" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VirtualDevice_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Device_sn_idx" ON "Device"("sn");

-- CreateIndex
CREATE INDEX "Device_salesOrderNo_idx" ON "Device"("salesOrderNo");

-- CreateIndex
CREATE INDEX "Device_sku_idx" ON "Device"("sku");

-- CreateIndex
CREATE INDEX "Device_state_idx" ON "Device"("state");

-- CreateIndex
CREATE INDEX "Device_mfr_idx" ON "Device"("mfr");

-- CreateIndex
CREATE INDEX "Device_seller_idx" ON "Device"("seller");

-- CreateIndex
CREATE INDEX "Device_activateCity_idx" ON "Device"("activateCity");

-- CreateIndex
CREATE INDEX "Device_activeAt_idx" ON "Device"("activeAt");

-- CreateIndex
CREATE INDEX "Device_stockState_idx" ON "Device"("stockState");

-- CreateIndex
CREATE INDEX "Device_imei_idx" ON "Device"("imei");

-- CreateIndex
CREATE INDEX "Device_saleState_idx" ON "Device"("saleState");

-- AddForeignKey
ALTER TABLE "Device" ADD CONSTRAINT "Device_virtualDeviceId_fkey" FOREIGN KEY ("virtualDeviceId") REFERENCES "VirtualDevice"("id") ON DELETE SET NULL ON UPDATE CASCADE;
