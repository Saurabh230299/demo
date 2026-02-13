// app/weather/Weather.tsx
'use client';

import { JSX, useMemo } from 'react';
import { useWeather } from './useWeather';
import WeatherInfo from './WeatherInfo';
import WeatherStatus from './WeatherStatus';

export default function Weather(): JSX.Element {
  const { weather, loading, error } = useWeather();

  // Derived state
  const hasWeatherData = useMemo(() => {
    return !loading && !error && weather !== null;
  }, [loading, error, weather]);

  return (
    <>
      <WeatherStatus loading={loading} error={error} />
      {hasWeatherData && <WeatherInfo weather={weather!} />}
    </>
  );
}
