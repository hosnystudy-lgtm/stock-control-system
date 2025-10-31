import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  users: User[];
}

const Login: React.FC<LoginProps> = ({ onLogin, users }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setError('');
      onLogin(user);
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-background">
      <div className="w-full max-w-sm p-8 space-y-8 bg-surface rounded-2xl shadow-2xl">
        <div className="text-center">
            <h1 className="text-3xl font-bold text-text-primary">Makhzani POS</h1>
            <p className="mt-2 text-text-secondary">Please sign in to continue</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                className="w-full px-4 py-3 text-text-primary placeholder-text-secondary bg-background border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Username (admin or cashier)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 text-text-primary placeholder-text-secondary bg-background border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
          </div>

          {error && <p className="text-sm text-center text-danger">{error}</p>}

          <div>
            <button
              type="submit"
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-primary rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface focus:ring-primary"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
