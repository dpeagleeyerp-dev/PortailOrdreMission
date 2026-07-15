export interface WeatherResponse {
  temperature: number;
  city: string;
  description: string;
  weatherCode: number;
}

export async function getWeather(
  latitude: number,
  longitude: number
): Promise<WeatherResponse> {
  const response = await fetch(
    `/api/weather?lat=${latitude}&lon=${longitude}`
  );

  if (!response.ok) {
    throw new Error("Impossible de récupérer la météo.");
  }

  return response.json();
}