import { useState } from "react";
import WeatherChart from "./components/WeatherChart";
import { getCurrentWeather, getForecast } from "./services/WeatherService";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      const currentResponse = await getCurrentWeather(city);
      const forecastResponse = await getForecast(city);
      setWeather(currentResponse.data);
      setForecast(forecastResponse.data.list.slice(0, 8));
      setError("");
    } catch (err) {
      setError("Unable to fetch weather data. Add a valid API key in WeatherService.js.");
      setWeather(null);
      setForecast([]);
    }
  };

  return (
    <main className="app-shell">
      <section className="panel">
        <p className="eyebrow">Experiment 13</p>
        <h1>React Weather Dashboard</h1>
        <div className="search-row">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
          <button onClick={fetchWeather}>Get Weather</button>
        </div>
        {error && <p className="error">{error}</p>}
        {weather && (
          <div className="summary">
            <h2>{weather.name}</h2>
            <p>Temperature: {weather.main.temp} C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Condition: {weather.weather[0].description}</p>
          </div>
        )}
      </section>
      <section className="panel">
        <WeatherChart data={forecast} />
      </section>
    </main>
  );
}
