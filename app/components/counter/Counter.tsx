// app/counter/Counter.tsx
'use client';

import { useReducer, useCallback, useMemo, JSX } from 'react';
import {
  counterReducer,
  initialState,
  CounterState,
} from './counterReducer';
import CounterControls from './CounterControls';

export default function Counter(): JSX.Element {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  // useCallback → prevents re-creation on every render
  const increment = useCallback(() => {
    dispatch({ type: 'INCREMENT' });
  }, []);

  const decrement = useCallback(() => {
    dispatch({ type: 'DECREMENT' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  // useMemo → derived state
  const isPositive = useMemo(() => {
    return state.count > 0;
  }, [state.count]);

  return (
    <div>
      <h2>Count: {state.count}</h2>

      <p>
        Status:{' '}
        <strong>{isPositive ? 'Positive' : 'Zero or Negative'}</strong>
      </p>

      <CounterControls
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    </div>
  );
}
