import React, { useState } from 'react';

const LoginPage = ({ onLogin, onSwitchToSignup }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [recoveryMsg, setRecoveryMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      if (remember) {
        localStorage.setItem('rememberedUser', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
      } else {
        localStorage.removeItem('rememberedUser');
        localStorage.removeItem('token');
      }
      onLogin({ ...data.user });
    } catch (err) {
      setError('Login failed.');
    }
  };

  // Auto-login if remembered
  React.useEffect(() => {
    const remembered = localStorage.getItem('rememberedUser');
    if (remembered) {
      const user = JSON.parse(remembered);
      onLogin({ ...user, id: Date.now() });
    }
  }, []);

  // Forgot password handler
  const handleForgot = () => {
    if (!username || !email) {
      setRecoveryMsg('Enter your username and email to recover password.');
      return;
    }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find(u => u.username === username && u.email === email);
    if (found) {
      setRecoveryMsg('Your password is: ' + found.password);
    } else {
      setRecoveryMsg('No account found for that username/email.');
    }
  };

  // Reset form fields when switching to signup
  const handleSwitchToSignup = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setError('');
    setRemember(false);
    setShowForgot(false);
    setRecoveryMsg('');
    onSwitchToSignup();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200 p-2 sm:p-4 overflow-x-hidden">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 max-w-md w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6">Login</h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="w-full mb-3 sm:mb-4 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-3 sm:mb-4 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-3 sm:mb-4 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
        />
        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-3 sm:mb-4 gap-2 sm:gap-0">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="remember" className="text-sm text-gray-700">Remember me</label>
          </div>
          <button type="button" className="sm:ml-auto text-blue-600 hover:underline text-sm" onClick={() => setShowForgot(v => !v)}>
            Forgot password?
          </button>
        </div>
        {showForgot && (
          <div className="mb-4">
            <button type="button" className="text-blue-600 underline text-sm mb-1" onClick={handleForgot}>Recover Password</button>
            {recoveryMsg && <div className="text-green-600 text-xs mt-1">{recoveryMsg}</div>}
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition duration-200 text-base"
        >
          Login
        </button>
        <button
          type="button"
          className="w-full text-blue-600 hover:underline text-sm mt-2"
          onClick={handleSwitchToSignup}
        >
          Don't have an account? Sign up
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
