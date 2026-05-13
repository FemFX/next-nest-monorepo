-- AlterTable
ALTER TABLE "cash_flows" ADD COLUMN     "project_stage_id" INTEGER;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_project_stage_id_fkey" FOREIGN KEY ("project_stage_id") REFERENCES "project_stages"("id") ON DELETE SET NULL ON UPDATE CASCADE;
