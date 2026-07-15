import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  if (!lat || !lon) {
    return NextResponse.json(
      {
        error: "Latitude ou longitude manquante.",
      },
      {
        status: 400,
      }
    );
  }

  // TODO :
  // Ici on appellera le service Météo-France.

  return NextResponse.json({
    city: "Montpellier",
    temperature: 28,
    description: "Ensoleillé",
    weatherCode: 0,
  });
}