function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>{weather.location.name}</h2>

      <p>🌡 Temp: {weather.current.temp_c}°C</p>

      <p>☁ Condition: {weather.current.condition.text}</p>

      <p>💧 Humidity: {weather.current.humidity}%</p>

      <p>🌬 Wind: {weather.current.wind_kph} kph</p>
    </div>
  );
}

export default WeatherCard;