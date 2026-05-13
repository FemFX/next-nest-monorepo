/*
  Warnings:

  - Added the required column `accrual_date` to the `cash_flows` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cash_flows" ADD COLUMN     "accrual_date" DATE NOT NULL;
