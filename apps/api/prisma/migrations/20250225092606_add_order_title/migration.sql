/*
  Warnings:

  - Added the required column `title` to the `supply_orders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "supply_orders" ADD COLUMN     "title" TEXT NOT NULL;
