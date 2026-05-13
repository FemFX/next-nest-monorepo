-- AlterTable
ALTER TABLE "supply_orders" ADD COLUMN     "supply_request_id" INTEGER;

-- AddForeignKey
ALTER TABLE "supply_orders" ADD CONSTRAINT "supply_orders_supply_request_id_fkey" FOREIGN KEY ("supply_request_id") REFERENCES "supply_requests"("id") ON DELETE SET NULL ON UPDATE CASCADE;
