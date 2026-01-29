import React from 'react';
import Counter from './components/Counter';
import ToggleMessage from './components/ToggleMessage';
import LoginStatus from './components/LoginStatus';
import FruitList from './components/FruitList';
import AddToList from './components/AddToList';
import LiftStateUp from './components/LiftStateUp';
import SimpleForm from './components/SimpleForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Assignment 4 - State & Interaction</h1>
      </header>
      <main style={{ padding: '20px' }}>
        <Counter />
        <ToggleMessage />
        <LoginStatus />
        <FruitList />
        <AddToList />
        <LiftStateUp />
        <SimpleForm />
      </main>
    </div>
  );
}

export default App;
