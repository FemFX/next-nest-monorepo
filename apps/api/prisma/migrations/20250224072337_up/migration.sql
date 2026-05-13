/*
  Warnings:

  - You are about to drop the column `architectural_project_contract_id` on the `cash_flows` table. All the data in the column will be lost.
  - You are about to drop the column `order_id` on the `cash_flows` table. All the data in the column will be lost.
  - You are about to drop the column `project_agreement_id` on the `cash_flows` table. All the data in the column will be lost.
  - You are about to drop the column `project_contract_id` on the `cash_flows` table. All the data in the column will be lost.
  - You are about to drop the column `work_act_id` on the `cash_flows` table. All the data in the column will be lost.
  - You are about to drop the column `volume` on the `works_on_stages` table. All the data in the column will be lost.
  - You are about to drop the `stage_checklist_items` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `work_checklist_items` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "cash_flows" DROP CONSTRAINT "cash_flows_architectural_project_contract_id_fkey";

-- DropForeignKey
ALTER TABLE "cash_flows" DROP CONSTRAINT "cash_flows_order_id_fkey";

-- DropForeignKey
ALTER TABLE "cash_flows" DROP CONSTRAINT "cash_flows_project_agreement_id_fkey";

-- DropForeignKey
ALTER TABLE "cash_flows" DROP CONSTRAINT "cash_flows_project_contract_id_fkey";

-- DropForeignKey
ALTER TABLE "cash_flows" DROP CONSTRAINT "cash_flows_work_act_id_fkey";

-- DropForeignKey
ALTER TABLE "stage_checklist_items" DROP CONSTRAINT "stage_checklist_items_stage_id_fkey";

-- DropForeignKey
ALTER TABLE "work_checklist_items" DROP CONSTRAINT "work_checklist_items_work_id_fkey";

-- AlterTable
ALTER TABLE "cash_flows" DROP COLUMN "architectural_project_contract_id",
DROP COLUMN "order_id",
DROP COLUMN "project_agreement_id",
DROP COLUMN "project_contract_id",
DROP COLUMN "work_act_id";

-- AlterTable
ALTER TABLE "stages" ADD COLUMN     "checklistItems" TEXT[];

-- AlterTable
ALTER TABLE "works" ADD COLUMN     "checklistItems" TEXT[];

-- AlterTable
ALTER TABLE "works_on_stages" DROP COLUMN "volume";

-- DropTable
DROP TABLE "stage_checklist_items";

-- DropTable
DROP TABLE "work_checklist_items";
