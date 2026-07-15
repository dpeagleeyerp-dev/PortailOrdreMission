-- CreateEnum
CREATE TYPE "public"."MissionStatus" AS ENUM ('BROUILLON', 'VALIDATION_ASSISTANTE', 'REFUSEE_ASSISTANTE', 'VALIDEE_ASSISTANTE', 'SIGNATURE_DIRECTEUR', 'REFUSEE_DIRECTEUR', 'SIGNEE', 'ARCHIVEE');

-- CreateTable
CREATE TABLE "public"."Mission" (
    "id" TEXT NOT NULL,
    "numero" TEXT,
    "statut" "public"."MissionStatus" NOT NULL DEFAULT 'BROUILLON',
    "objet" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "dateDepart" TIMESTAMP(3) NOT NULL,
    "dateRetour" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Mission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Mission_numero_key" ON "public"."Mission"("numero");

-- AddForeignKey
ALTER TABLE "public"."Mission" ADD CONSTRAINT "Mission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
