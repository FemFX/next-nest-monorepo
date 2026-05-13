-- AlterTable
ALTER TABLE "architectural_projects" ADD COLUMN     "is_contract_signed" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "project_agreements" ADD COLUMN     "is_signed" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "is_contract_signed" BOOLEAN NOT NULL DEFAULT false;
