/*
  Warnings:

  - You are about to drop the column `supply_request_id` on the `supply_orders` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "attachmentable_entity" ADD VALUE 'supply_request';

-- AlterEnum
ALTER TYPE "commentable_entity" ADD VALUE 'supply_request';

-- DropForeignKey
ALTER TABLE "supply_orders" DROP CONSTRAINT "supply_orders_supply_request_id_fkey";

-- AlterTable
ALTER TABLE "attachments" ADD COLUMN     "supply_request_id" INTEGER;

-- AlterTable
ALTER TABLE "comments" ADD COLUMN     "supply_request_id" INTEGER;

-- AlterTable
ALTER TABLE "supply_orders" DROP COLUMN "supply_request_id";

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_supply_request_id_fkey" FOREIGN KEY ("supply_request_id") REFERENCES "supply_requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_supply_request_id_fkey" FOREIGN KEY ("supply_request_id") REFERENCES "supply_requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;
