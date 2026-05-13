/*
  Warnings:

  - A unique constraint covering the columns `[task_id,project_report_id]` on the table `tasks_on_entities` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[task_id,project_issue_id]` on the table `tasks_on_entities` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
ALTER TYPE "document_template_scope" ADD VALUE 'architectural_design';

-- AlterTable
ALTER TABLE "comments" ADD COLUMN     "transaction_id" INTEGER;

-- AlterTable
ALTER TABLE "configuration_document_templates" ADD COLUMN     "is_archived" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "project_issues" ADD COLUMN     "revealed_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "tasks_on_entities" ADD COLUMN     "project_issue_id" INTEGER,
ADD COLUMN     "project_report_id" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "tasks_on_entities_task_id_project_report_id_key" ON "tasks_on_entities"("task_id", "project_report_id");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_on_entities_task_id_project_issue_id_key" ON "tasks_on_entities"("task_id", "project_issue_id");

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_transaction_id_fkey" FOREIGN KEY ("transaction_id") REFERENCES "transactions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks_on_entities" ADD CONSTRAINT "tasks_on_entities_project_report_id_fkey" FOREIGN KEY ("project_report_id") REFERENCES "project_reports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks_on_entities" ADD CONSTRAINT "tasks_on_entities_project_issue_id_fkey" FOREIGN KEY ("project_issue_id") REFERENCES "project_issues"("id") ON DELETE CASCADE ON UPDATE CASCADE;
