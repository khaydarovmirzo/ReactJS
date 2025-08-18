// src/features/weather/api/useWeather.api.ts
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  fetchCurrentWeather,
  fetchFiveDayForecast,
  fetchSevenDayForecast,
} from "./weather.api";

export const useWeather = () => {
  const [city, setCity] = useState(import.meta.env.VITE_DEFAULT_CITY ?? "London");
  const [lang] = useState(import.meta.env.VITE_DEFAULT_LANG ?? "en");
  const [forecastType, setForecastType] = useState<"5" | "7">("5");

  const current = useQuery({
    queryKey: ["weather", city, lang],
    queryFn: () => fetchCurrentWeather(city, lang),
    staleTime: 1000 * 60 * 5,
    retry: false, // ⛔ don't retry on error
    refetchOnWindowFocus: false, // ⛔ don't refetch when tab gains focus
  });

  const forecast = useQuery({
    queryKey: ["forecast", city, lang, forecastType],
    queryFn: () =>
      forecastType === "5"
        ? fetchFiveDayForecast(city, lang)
        : fetchSevenDayForecast(city, lang),
    staleTime: 1000 * 60 * 30,
    retry: false, // ⛔ don't retry on error
    refetchOnWindowFocus: false, // ⛔ don't refetch when tab gains focus
  });

  const fetchWeather = (newCity: string) => setCity(newCity);

  return {
    city,
    setCity,
    forecastType,
    setForecastType,
    data: current.data,
    forecast: forecast.data,
    isLoading: current.isLoading || forecast.isLoading,
    error: current.error || forecast.error || null,
    fetchWeather,
  };
};
