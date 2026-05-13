-- AlterTable
ALTER TABLE "cash_flows" ADD COLUMN     "payment_stage_id" INTEGER;

-- AlterTable
ALTER TABLE "project_works" ADD COLUMN     "material_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "other_expenses" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
ADD COLUMN     "work_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0;

-- CreateTable
CREATE TABLE "payment_stages" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "amount" DECIMAL(19,4) NOT NULL,
    "date" DATE NOT NULL,
    "project_id" INTEGER,
    "architectural_project_id" INTEGER,

    CONSTRAINT "payment_stages_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_payment_stage_id_fkey" FOREIGN KEY ("payment_stage_id") REFERENCES "payment_stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_stages" ADD CONSTRAINT "payment_stages_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_stages" ADD CONSTRAINT "payment_stages_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
