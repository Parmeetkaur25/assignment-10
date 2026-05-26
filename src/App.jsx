import { useEffect, useRef, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

function App() {


  const [city, setCity] = useState("New York");
  const [debouncedCity, setDebouncedCity] = useState("New York");

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const timerRef = useRef(null);

 
  useEffect(() => {
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setDebouncedCity(city);
    }, 500);

    return () => clearTimeout(timerRef.current);
  }, [city]);

  
  useEffect(() => {
    async function fetchWeather() {
      if (!debouncedCity) return;

      try {
        setLoading(true);
        setError("");

       const response = await fetch(
  `http://api.weatherapi.com/v1/current.json?key=fc5c0b1b00044ee4a9a82255261804&q=${debouncedCity}&aqi=no`
);

        if (!response.ok) {
          throw new Error("City not found");
        }

        const data = await response.json();

        setWeather(data);
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [debouncedCity]);

  return (
    <div className="app">
      <div className="weather-container">
        <h1>Weather App</h1>

        <SearchBar city={city} setCity={setCity} />

        {loading && <Loader />}

        {error && <ErrorMessage error={error} />}

        {weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
}

export default App;