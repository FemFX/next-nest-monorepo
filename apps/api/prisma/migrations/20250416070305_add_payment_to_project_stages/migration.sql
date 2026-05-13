-- CreateTable
CREATE TABLE "payment_on_project_stages" (
    "payment_stage_id" INTEGER NOT NULL,
    "project_stage_id" INTEGER NOT NULL,
    "percent" INTEGER NOT NULL,

    CONSTRAINT "payment_on_project_stages_pkey" PRIMARY KEY ("payment_stage_id","project_stage_id")
);

-- AddForeignKey
ALTER TABLE "payment_on_project_stages" ADD CONSTRAINT "payment_on_project_stages_payment_stage_id_fkey" FOREIGN KEY ("payment_stage_id") REFERENCES "payment_stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_on_project_stages" ADD CONSTRAINT "payment_on_project_stages_project_stage_id_fkey" FOREIGN KEY ("project_stage_id") REFERENCES "project_stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;
