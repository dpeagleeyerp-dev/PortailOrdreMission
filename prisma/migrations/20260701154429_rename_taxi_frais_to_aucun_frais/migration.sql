/*
  Warnings:

  - You are about to drop the column `taxiFrais` on the `Mission` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Mission" DROP COLUMN "taxiFrais",
ADD COLUMN     "AucunFrais" BOOLEAN NOT NULL DEFAULT false;
