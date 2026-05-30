import React from 'react';
import './App.css';
import UserList from './UserList';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>My API Project</h1>
      </header>
      <main>
        <UserList/>
      </main>
    </div>
  );
}

export default App;