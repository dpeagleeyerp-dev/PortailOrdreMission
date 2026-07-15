/*
  Warnings:

  - You are about to drop the column `AucunFrais` on the `Mission` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Mission" DROP COLUMN "AucunFrais",
ADD COLUMN     "aucunFrais" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "priseEnChargeTotale" BOOLEAN NOT NULL DEFAULT false;
