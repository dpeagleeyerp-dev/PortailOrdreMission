-- AlterTable
ALTER TABLE "public"."Mission" ADD COLUMN     "convocationDateDepart" TIMESTAMP(3),
ADD COLUMN     "convocationDateRetour" TIMESTAMP(3),
ADD COLUMN     "convocationHeureDepart" TEXT,
ADD COLUMN     "convocationHeureRetour" TEXT;
