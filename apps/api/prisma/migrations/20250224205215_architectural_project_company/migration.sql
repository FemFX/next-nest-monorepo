-- AlterTable
ALTER TABLE "architectural_projects" ADD COLUMN     "company_id" INTEGER;

-- AddForeignKey
ALTER TABLE "architectural_projects" ADD CONSTRAINT "architectural_projects_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "company_legal_entities"("id") ON DELETE SET NULL ON UPDATE CASCADE;
