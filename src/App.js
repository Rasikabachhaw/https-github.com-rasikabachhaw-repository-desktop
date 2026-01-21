import React, { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import './App.css';

function App() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(localStorage.getItem('auth') === 'true');
  }, []);

  const handleLogin = () => {
    localStorage.setItem('auth', 'true');
    setAuthed(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth');
    setAuthed(false);
  };

  return (
    <div className="App" style={{ backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      {authed ? <Dashboard onLogout={handleLogout} /> : <Login onLogin={handleLogin} />}
    </div>
  );
}

export default App;
