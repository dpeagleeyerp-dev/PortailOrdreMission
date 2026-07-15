"use client";

import { useEffect, useState } from "react";
import { getWeather } from "@/services/weather/weather.service";

import {
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudFog,
  Moon,
} from "lucide-react";

type WeatherState = {
  temperature: number;
  city: string;
  description: string;
  icon: React.ElementType;
};

export default function Weather() {
  const [weather, setWeather] = useState<WeatherState | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      const data = await getWeather(
        coords.latitude,
        coords.longitude
    );

      const code = data.weatherCode;

      let Icon = Sun;

      if ([1, 2].includes(code)) Icon = Cloud;
      if ([3].includes(code)) Icon = Cloud;
      if ([51, 61, 63, 65].includes(code)) Icon = CloudRain;
      if ([71, 73, 75].includes(code)) Icon = CloudSnow;
      if ([95].includes(code)) Icon = CloudLightning;
      if ([45, 48].includes(code)) Icon = CloudFog;
      if ([0].includes(code)) Icon = Sun;

      setWeather({
        temperature: data.temperature,
        city: data.city,
        description: data.description,
        icon: Icon,
      });
    });
  }, []);

  if (!weather) return null;

  const Icon = weather.icon;

  return (
    <div
      title={`${weather.city}
${weather.description}`}
      className="
      flex
      items-center
      gap-2
      rounded-xl
      px-3
      py-2
      text-sm
      font-medium
      text-slate-600
      hover:bg-slate-100
      transition
      "
    >
      <Icon
        size={18}
        className="text-amber-500"
      />

      <span>

        {weather.temperature}°

      </span>
    </div>
  );
}