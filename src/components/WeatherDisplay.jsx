// components/WeatherDisplay.jsx
function WeatherDisplay({ temp, humidity, condition }) {
  return (
    <div className="weather-info">
      <p>🌡️ Temperature: {temp}°C</p>
      <p>💧 Humidity: {humidity}%</p>
      <p>🌥️ Condition: {condition}</p>
    </div>
  );
}

export default WeatherDisplay;
