'use client';

import { useEffect, useState } from 'react';

export default function WeatherPage() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Example: New Delhi coordinates
  const LAT = 28.6139;
  const LON = 77.2090;

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        setWeather(data.current_weather);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  return (
    <main style={{ padding: '40px', color: 'black' }}>
      <h1>Weather App</h1>

      {loading && <p>Loading weather...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weather && !loading && (
        <div>
          <p><strong>Temperature:</strong> {weather.temperature}°C</p>
          <p><strong>Wind Speed:</strong> {weather.windspeed} km/h</p>
          <p><strong>Weather Code:</strong> {weather.weathercode}</p>
        </div>
      )}
    </main>
  );
}
