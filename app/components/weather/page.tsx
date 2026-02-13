import { JSX } from 'react';
import Weather from './Weather';

export default function WeatherPage(): JSX.Element {
  return (
    <main style={{ padding: '40px', color: 'black' }}>
      <h1>Weather App</h1>
      <Weather />
    </main>
  );
}
