import { useState } from "react";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [unit, setUnit] = useState("metric");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const API_KEY = "5803bcedeea2046aee1b7521b8a520bb";

  const fetchWeather = async (cityName, unitType) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${API_KEY}&units=${unitType}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Please enter a valid city name.");
        } else {
          throw new Error("Failed to fetch weather data.");
        }
      }

      const data = await response.json();
      setWeatherData(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError("Please enter a city name.");
      return;
    }

    fetchWeather(trimmedCity, unit);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const getUnitSymbol = () => {
    return unit === "metric" ? "°C" : "°F";
  };

  const getWindSpeedUnit = () => {
    return unit === "metric" ? "m/s" : "mph";
  };

  return (
    <div className="app-container">
      <div className="weather-container">
        <h1>Weather App</h1>

        <div className="form-section">
          <div className="input-group">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name"
              className="city-input"
            />
            <button onClick={handleSearch} className="search-btn">
              Search
            </button>
          </div>

          <div className="unit-group">
            <label>Unit:</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="unit-select"
            >
              <option value="metric">Celsius</option>
              <option value="imperial">Fahrenheit</option>
            </select>
          </div>
        </div>

        {loading && <div className="loading">Loading...</div>}

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {weatherData && !loading && (
          <div className="weather-result">
            <h2>
              Weather in {weatherData.name}, {weatherData.sys?.country}
            </h2>

            {weatherData.weather?.[0]?.icon && (
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt={weatherData.weather?.[0]?.description}
                className="weather-icon"
              />
            )}

            <p>
              <strong>Condition:</strong>{" "}
              {weatherData.weather?.[0]?.description}
            </p>

            <p>
              <strong>Temperature:</strong> {weatherData.main?.temp?.toFixed(1)}
              {getUnitSymbol()}
            </p>

            <p>
              <strong>Feels Like:</strong>{" "}
              {weatherData.main?.feels_like?.toFixed(1)}
              {getUnitSymbol()}
            </p>

            <p>
              <strong>Humidity:</strong> {weatherData.main?.humidity}%
            </p>

            <p>
              <strong>Wind Speed:</strong> {weatherData.wind?.speed?.toFixed(1)}{" "}
              {getWindSpeedUnit()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
