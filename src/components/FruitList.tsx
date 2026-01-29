import React from 'react';

const FruitList: React.FC = () => {
  const fruits: string[] = ['Apple', 'Banana', 'Orange', 'Grapes', 'Strawberry'];

  return (
    <div style={{ padding: '20px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>Task 4 - Fruit List Renderer</h3>
      <p>Total Fruits: <strong>{fruits.length}</strong></p>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default FruitList;