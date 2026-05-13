-- AlterTable
ALTER TABLE "project_resources" ADD COLUMN     "is_canceled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "project_stages" ADD COLUMN     "is_canceled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "is_overhead" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "project_works" ADD COLUMN     "is_canceled" BOOLEAN NOT NULL DEFAULT false;
