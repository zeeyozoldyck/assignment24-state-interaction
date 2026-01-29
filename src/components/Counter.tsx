import React, { useState } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ padding: '20px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>Task 1 - Counter</h3>
      <p>Current Count: <strong>{count}</strong></p>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease} style={{ marginLeft: '10px' }}>Decrease</button>
      <button onClick={reset} style={{ marginLeft: '10px' }}>Reset</button>
    </div>
  );
};

export default Counter;