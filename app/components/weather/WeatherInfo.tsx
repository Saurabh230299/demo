// app/weather/WeatherInfo.tsx
'use client';

import { JSX } from 'react';
import { WeatherData } from './types';

type Props = {
  weather: WeatherData;
};

export default function WeatherInfo({ weather }: Props): JSX.Element {
  return (
    <div>
      <p>
        <strong>Temperature:</strong> {weather.temperature}°C
      </p>
      <p>
        <strong>Wind Speed:</strong> {weather.windspeed} km/h
      </p>
      <p>
        <strong>Weather Code:</strong> {weather.weathercode}
      </p>
    </div>
  );
}
