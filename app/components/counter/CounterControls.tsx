'use client';

import { JSX } from "react";

type Props = {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
};

export default function CounterControls({
  onIncrement,
  onDecrement,
  onReset,
}: Props): JSX.Element {
  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      <button onClick={onIncrement}>Increment</button>
      <button onClick={onDecrement}>Decrement</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}
