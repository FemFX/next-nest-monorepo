-- AlterTable
ALTER TABLE "project_resources" ADD COLUMN     "actual_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "ordered_volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0;

-- AlterTable
ALTER TABLE "project_works" ADD COLUMN     "actual_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0;
