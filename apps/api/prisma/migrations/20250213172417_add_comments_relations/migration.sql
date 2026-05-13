-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "commentable_entity" ADD VALUE 'project_issue';
ALTER TYPE "commentable_entity" ADD VALUE 'project_report';

-- AlterTable
ALTER TABLE "comments" ADD COLUMN     "project_issue_id" INTEGER,
ADD COLUMN     "project_report_id" INTEGER;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_project_issue_id_fkey" FOREIGN KEY ("project_issue_id") REFERENCES "project_issues"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_project_report_id_fkey" FOREIGN KEY ("project_report_id") REFERENCES "project_reports"("id") ON DELETE CASCADE ON UPDATE CASCADE;
