/*
  Warnings:

  - You are about to drop the column `material_price` on the `project_works` table. All the data in the column will be lost.
  - You are about to drop the column `other_expenses` on the `project_works` table. All the data in the column will be lost.
  - You are about to drop the column `work_price` on the `project_works` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "project_works" DROP COLUMN "material_price",
DROP COLUMN "other_expenses",
DROP COLUMN "work_price",
ADD COLUMN     "actual_material_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "actual_other_expenses" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "actual_work_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "plan_material_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "plan_other_expenses" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "plan_work_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0;
