import React, { useState } from 'react';
import InputChild from './InputChild';

const LiftStateUp: React.FC = () => {
  const [text, setText] = useState<string>('');

  return (
    <div style={{ padding: '20px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>Task 6 - Lifting State Up</h3>
      <InputChild value={text} onChange={setText} />
      <p>You typed: <strong>{text}</strong></p>
    </div>
  );
};

export default LiftStateUp;