-- CreateEnum
CREATE TYPE "SupplyRequestStatus" AS ENUM ('New', 'Accepted', 'Done', 'Duplicate');

-- CreateTable
CREATE TABLE "supply_requests" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "deadline" TIMESTAMP(3),
    "deliveryDate" TIMESTAMP(3),
    "acceptedAt" TIMESTAMP(3),
    "status" "SupplyRequestStatus" NOT NULL DEFAULT 'New',
    "project_id" INTEGER NOT NULL,

    CONSTRAINT "supply_requests_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "supply_requests" ADD CONSTRAINT "supply_requests_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_requests" ADD CONSTRAINT "supply_requests_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
