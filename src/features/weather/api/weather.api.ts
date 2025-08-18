// src/features/weather/api/weather.api.ts

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY!;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

/**
 * Current weather by city name
 */
export async function fetchCurrentWeather(city: string, lang: string = "en") {
  console.log("🔑 Using API Key:", API_KEY);
  const res = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=${lang}`
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Failed to fetch current weather for ${city}`);
  }
  return data;
}

/**
 * 5-day forecast by city name — grouped by one entry per day (12:00 PM)
 */
export async function fetchFiveDayForecast(city: string, lang: string = "en") {
  console.log(`📅 Fetching 5-day forecast for: ${city}`);
  const res = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=${lang}`
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Failed to fetch 5-day forecast for ${city}`);
  }

  // Group by date, picking the 12:00:00 reading
  const grouped = data.list.filter((item: any) =>
    item.dt_txt.includes("12:00:00")
  );

  console.log("📊 Grouped 5-day forecast:", grouped);
  return { city: data.city, list: grouped };
}


export async function fetchSevenDayForecast(city: string, lang = "en") {
  // Step 1: Get coordinates for One Call API
  const coordRes = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`
  );
  const coordData = await coordRes.json();

  if (!coordRes.ok) {
    throw new Error(coordData.message || `City ${city} not found`);
  }

  const { lat, lon } = coordData.coord;

  // Step 2: Try One Call 3.0 first
  try {
    const oneCallUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=metric&lang=${lang}&appid=${API_KEY}`;
    console.log("🌍 Trying One Call 3.0:", oneCallUrl);

    const oneCallRes = await fetch(oneCallUrl);
    const oneCallData = await oneCallRes.json();

    if (oneCallRes.ok && oneCallData.daily) {
      console.log("✅ One Call 3.0 success");
      return oneCallData.daily;
    } else {
      throw new Error(oneCallData.message || "One Call 3.0 not available");
    }
  } catch (err) {
    console.warn("⚠ One Call 3.0 failed, falling back to forecast/daily:", err);
  }

  // Step 3: Fallback to forecast/daily (API 2.5)
  try {
    const dailyUrl = `${BASE_URL}/forecast/daily?q=${encodeURIComponent(city)}&cnt=7&appid=${API_KEY}&units=metric&lang=${lang}`;
    console.log("📅 Trying forecast/daily:", dailyUrl);

    const dailyRes = await fetch(dailyUrl);
    const dailyData = await dailyRes.json();

    if (dailyRes.ok && dailyData.list) {
      console.log("✅ forecast/daily success");
      return dailyData.list;
    } else {
      throw new Error(dailyData.message || "forecast/daily not available");
    }
  } catch (err) {
    console.error("❌ Both One Call and forecast/daily failed:", err);
    throw new Error("No 7-day forecast API available for this API key.");
  }
}


