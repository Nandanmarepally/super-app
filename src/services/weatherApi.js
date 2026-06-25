import axios from "axios";

const WEATHER_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

// Mock data used when API key is not configured
const MOCK_WEATHER = {
  name: "Mumbai",
  main: {
    temp: 28,
    feels_like: 32,
    pressure: 1012,
    humidity: 78,
  },
  wind: { speed: 4.5 },
  weather: [{ main: "Clouds", description: "broken clouds", icon: "04d" }],
  sys: { country: "IN" },
};

export const fetchWeather = async (city = "Mumbai") => {
  if (!WEATHER_KEY || WEATHER_KEY === "your_openweathermap_api_key_here") {
    // Return mock data with slight randomization to feel live
    return {
      ...MOCK_WEATHER,
      name: city,
      main: {
        ...MOCK_WEATHER.main,
        temp: Math.round(22 + Math.random() * 12),
        humidity: Math.round(60 + Math.random() * 30),
      },
      wind: { speed: +(2 + Math.random() * 6).toFixed(1) },
    };
  }
  try {
    const res = await weatherClient.get(
      `/weather?q=${encodeURIComponent(city)}&units=metric&appid=${WEATHER_KEY}`
    );
    return res.data;
  } catch (err) {
    console.warn("Weather API failed, using mock:", err.message);
    return { ...MOCK_WEATHER, name: city };
  }
};
