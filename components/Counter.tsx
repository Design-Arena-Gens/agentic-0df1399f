'use client';

import { useState } from 'react';

interface CounterProps {
  initialCount?: number;
  step?: number;
}

export default function Counter({ initialCount = 0, step = 1 }: CounterProps) {
  const [count, setCount] = useState(initialCount);

  return (
    <div className="counter" data-testid="counter">
      <h2>Counter Component</h2>
      <p data-testid="count-display">Count: {count}</p>
      <div className="button-group">
        <button
          data-testid="increment-button"
          onClick={() => setCount(count + step)}
        >
          Increment
        </button>
        <button
          data-testid="decrement-button"
          onClick={() => setCount(count - step)}
        >
          Decrement
        </button>
        <button
          data-testid="reset-button"
          onClick={() => setCount(initialCount)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
