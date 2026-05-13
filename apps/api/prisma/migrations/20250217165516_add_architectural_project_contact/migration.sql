/*
  Warnings:

  - A unique constraint covering the columns `[architectural_project_contract_template_id]` on the table `files` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[architectural_project_contract_scan_id]` on the table `files` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "files" ADD COLUMN     "architectural_project_contract_scan_id" INTEGER,
ADD COLUMN     "architectural_project_contract_template_id" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "files_architectural_project_contract_template_id_key" ON "files"("architectural_project_contract_template_id");

-- CreateIndex
CREATE UNIQUE INDEX "files_architectural_project_contract_scan_id_key" ON "files"("architectural_project_contract_scan_id");

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_architectural_project_contract_template_id_fkey" FOREIGN KEY ("architectural_project_contract_template_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_architectural_project_contract_scan_id_fkey" FOREIGN KEY ("architectural_project_contract_scan_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
