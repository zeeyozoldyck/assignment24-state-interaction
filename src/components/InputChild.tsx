import React from 'react';

interface InputChildProps {
  value: string;
  onChange: (value: string) => void;
}

const InputChild: React.FC<InputChildProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something here..."
      />
    </div>
  );
};

export default InputChild;