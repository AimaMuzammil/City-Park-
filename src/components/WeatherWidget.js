import React, { useState } from 'react';
import './WeatherWidget.css';

const weatherStates = [
  { icon: '☀️', condition: 'Sunny', temp: 28, humidity: 45, wind: 12, feel: 'Great for walks!' },
  { icon: '⛅', condition: 'Partly Cloudy', temp: 24, humidity: 60, wind: 18, feel: 'Pleasant outside' },
  { icon: '🌤', condition: 'Mostly Sunny', temp: 26, humidity: 50, wind: 10, feel: 'Perfect park day!' },
  { icon: '🌥', condition: 'Cloudy', temp: 21, humidity: 70, wind: 20, feel: 'Nice and cool' },
];

function WeatherWidget() {
  const [weather] = useState(() =>
    weatherStates[Math.floor(Math.random() * weatherStates.length)]
  );
  const [uvIndex] = useState(() => Math.floor(Math.random() * 4 + 4));
  const [aqi] = useState(() => Math.floor(Math.random() * 30 + 25));

  const getUVLabel = (uv) => {
    if (uv <= 2) return { label: 'Low', color: '#4ade80' };
    if (uv <= 5) return { label: 'Moderate', color: '#facc15' };
    if (uv <= 7) return { label: 'High', color: '#fb923c' };
    return { label: 'Very High', color: '#f87171' };
  };

  const uvInfo = getUVLabel(uvIndex);

  return (
    <div className="weather-widget">
      <div className="weather-header">
        <span className="widget-label">🌤 Weather</span>
        <span className="weather-location">City Park</span>
      </div>

      <div className="weather-main">
        <div className="weather-icon-big">{weather.icon}</div>
        <div className="weather-temp-block">
          <span className="weather-temp">{weather.temp}°C</span>
          <span className="weather-condition">{weather.condition}</span>
        </div>
      </div>

      <div className="weather-feel">{weather.feel}</div>

      <div className="weather-details">
        <div className="weather-detail">
          <span>💧</span>
          <span>{weather.humidity}%</span>
          <small>Humidity</small>
        </div>
        <div className="weather-detail">
          <span>💨</span>
          <span>{weather.wind}</span>
          <small>km/h</small>
        </div>
        <div className="weather-detail">
          <span>🔆</span>
          <span style={{ color: uvInfo.color }}>{uvIndex}</span>
          <small>UV {uvInfo.label}</small>
        </div>
      </div>

      <div className="aqi-bar">
        <span>Air Quality</span>
        <div className="aqi-track">
          <div
            className="aqi-fill"
            style={{ width: `${(aqi / 150) * 100}%`, background: aqi < 50 ? '#4ade80' : '#facc15' }}
          ></div>
        </div>
        <span className="aqi-val">{aqi} AQI — Good</span>
      </div>
    </div>
  );
}

export default WeatherWidget;
