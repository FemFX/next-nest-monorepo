-- CreateEnum
CREATE TYPE "service_type" AS ENUM ('iframe');

-- CreateTable
CREATE TABLE "services" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "type" "service_type" NOT NULL,
    "payload" JSONB NOT NULL,
    "secret" TEXT NOT NULL,
    "ttl" INTEGER NOT NULL,

    CONSTRAINT "services_pkey" PRIMARY KEY ("id")
);
