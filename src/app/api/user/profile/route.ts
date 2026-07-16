import { NextResponse } from "next/server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);

  console.log("SESSION =", session);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Non autorisé" },
      { status: 401 }
    );
  }

  const body = await request.json();

  console.log("BODY =", body);

  const user = await prisma.user.update({
    where: {
      id: session.user.id,
    },
    data: {
      firstname: body.firstname,
      lastname: body.lastname,
      telephone: body.telephone,
      fonction: body.fonction,
      service: body.service,
      grade: body.grade,
      residenceAdministrative: body.residenceAdministrative,
      residenceFamiliale: body.residenceFamiliale,
      immatriculation: body.immatriculation,
      puissanceFiscale: body.puissanceFiscale,
    },
  });

  console.log("UPDATED USER =", user);

  return NextResponse.json(user);
}