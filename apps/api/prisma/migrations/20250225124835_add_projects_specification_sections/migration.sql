-- CreateTable
CREATE TABLE "projects_specification_sections" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "projects_specification_sections_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "projects_specification_sections" ADD CONSTRAINT "projects_specification_sections_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
