import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcrypt";

import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Non autorisé" },
      { status: 401 }
    );
  }

  const body = await req.json();

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
  });

  if (!user) {
    return NextResponse.json(
      { error: "Utilisateur introuvable" },
      { status: 404 }
    );
  }

  const valid = await bcrypt.compare(
    body.currentPassword,
    user.password
  );

  if (!valid) {
    return NextResponse.json(
      { error: "Mot de passe incorrect" },
      { status: 400 }
    );
  }

  const hash = await bcrypt.hash(
    body.newPassword,
    10
  );

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      password: hash,
    },
  });

  return NextResponse.json({
    success: true,
  });
}