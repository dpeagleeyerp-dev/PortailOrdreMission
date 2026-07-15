-- AlterTable
ALTER TABLE "public"."Mission" ADD COLUMN     "autresFrais" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "commentaireFrais" TEXT;
