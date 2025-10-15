// src/components/Login.jsx
import React, { useState } from 'react';
import './login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!password) {
      setError('Password is required');
      return;
    }
    
    setError(''); // Clear errors

    // Simulate login process
    console.log('Logging in with:', { email, password });
    alert(`Logged in as ${email}`);

    // Reset form
    setEmail('');
    setPassword('');
  }

  return (
    <div className="login-container">
      <h1 className="welcome-heading">Welcome to Fit</h1>
      
      {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        
        <input
          id="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
<br></br>
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
<br></br>
        <button type="submit">submit</button>
      </form>
    </div>
  );
}

export default Login;
