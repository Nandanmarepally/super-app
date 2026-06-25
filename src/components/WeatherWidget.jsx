import { useState, useEffect, useCallback } from "react";
import { fetchWeather } from "../services/weatherApi";

const WEATHER_ICONS = {
  Clear: "☀️",
  Clouds: "⛅",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Fog: "🌫️",
  Haze: "🌫️",
  Smoke: "💨",
};

const CITIES = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad"];

function getWeatherIcon(main) {
  return WEATHER_ICONS[main] || "🌡️";
}

function formatDateTime(date) {
  const d = date || new Date();
  const dateStr = d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timeStr = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return { dateStr, timeStr };
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("Mumbai");
  const [now, setNow] = useState(new Date());

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const loadWeather = useCallback(async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(cityName);
      setWeather(data);
    } catch {
      setError("Unable to load weather data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(city);
  }, [city, loadWeather]);

  const { dateStr, timeStr } = formatDateTime(now);

  return (
    <div className="h-full flex flex-col rounded-2xl overflow-hidden shadow-card">
      {/* Date / Time Bar */}
      <div className="bg-weather-gradient px-5 py-3 flex items-center justify-between">
        <span className="text-white font-semibold text-sm">{dateStr}</span>
        <div className="flex items-center gap-2">
          {/* City selector */}
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-white/10 text-white text-xs rounded-lg px-2 py-1 border border-white/20 cursor-pointer focus:outline-none"
          >
            {CITIES.map((c) => (
              <option key={c} value={c} className="bg-dark-700 text-white">
                {c}
              </option>
            ))}
          </select>
          <span className="text-white font-bold text-sm tracking-wide">
            {timeStr.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Weather Content */}
      <div className="flex-1 bg-dark-700 px-5 py-4 flex items-center">
        {loading && (
          <div className="flex items-center gap-3 text-gray-400 text-sm">
            <div className="w-5 h-5 border-2 border-accent-green/30 border-t-accent-green rounded-full animate-spin" />
            Loading weather…
          </div>
        )}
        {error && !loading && (
          <p className="text-red-400 text-sm">{error}</p>
        )}
        {weather && !loading && (
          <div className="w-full flex items-center justify-between gap-4">
            {/* Left: Icon + Temp */}
            <div className="flex items-center gap-3">
              <span className="text-5xl" title={weather.weather?.[0]?.description}>
                {getWeatherIcon(weather.weather?.[0]?.main)}
              </span>
              <div>
                <div className="text-3xl font-bold text-white">
                  {Math.round(weather.main?.temp)}°C
                </div>
                <div className="text-gray-400 text-sm capitalize">
                  {weather.weather?.[0]?.description}
                </div>
                <div className="text-gray-500 text-xs">
                  {weather.name}, {weather.sys?.country}
                </div>
              </div>
            </div>

            {/* Right: Stats */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="text-base">💨</span>
                <div>
                  <div className="text-white font-semibold">
                    {weather.wind?.speed} km/h
                  </div>
                  <div className="text-gray-500 text-xs">Wind</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-base">🌡️</span>
                <div>
                  <div className="text-white font-semibold">
                    {weather.main?.pressure} mbar
                  </div>
                  <div className="text-gray-500 text-xs">Pressure</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-base">💧</span>
                <div>
                  <div className="text-white font-semibold">
                    {weather.main?.humidity}%
                  </div>
                  <div className="text-gray-500 text-xs">Humidity</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-base">🌡️</span>
                <div>
                  <div className="text-white font-semibold">
                    {Math.round(weather.main?.feels_like)}°C
                  </div>
                  <div className="text-gray-500 text-xs">Feels like</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
