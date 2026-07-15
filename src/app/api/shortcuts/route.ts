import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json([], { status: 401 });
  }

  const shortcuts = await prisma.shortcut.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      order: "asc",
    },
  });

  return NextResponse.json(shortcuts);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { message: "Non authentifié" },
      { status: 401 }
    );
  }

  const body = await request.json();

  const shortcut = await prisma.shortcut.create({
    data: {
      userId: session.user.id,

      type: "EXTERNAL",

      title: body.title,

      url: body.url,

      icon: body.icon,

      color: body.color ?? null,

      isPinned: true,

      order: 999,
    },
  });

  return NextResponse.json(shortcut);
}