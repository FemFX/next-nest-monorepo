-- AlterTable
ALTER TABLE "project_stage_checklist_items" ADD COLUMN     "order" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "project_work_checklist_items" ADD COLUMN     "order" INTEGER NOT NULL DEFAULT 0;
