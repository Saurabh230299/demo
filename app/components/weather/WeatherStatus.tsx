'use client';

import { JSX } from "react";

type Props = {
  loading: boolean;
  error: string | null;
};

export default function WeatherStatus({
  loading,
  error,
}: Props): JSX.Element | null {
  if (loading) {
    return <p>Loading weather...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return null;
}
