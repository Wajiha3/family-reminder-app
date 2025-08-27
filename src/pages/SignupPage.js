import React, { useState } from 'react';


export default function SignupPage({ onSignup, onSwitchToLogin }) {
  // Pre-fill from invite if present
  const inviteInfo = window.inviteToken ? window.inviteToken : null;
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('member');
  const [profilePic, setProfilePic] = useState('');
  const [error, setError] = useState('');

  // If coming from invite, pre-select role/familyId (handled in AcceptInvitePage)

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    try {
      // If role is member, require familyId (could be from invite or context)
      let signupBody = { name, email, password, role };
      if (role === 'member' && window.familyId) signupBody.familyId = window.familyId;
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupBody)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Signup failed');
        return;
      }
      localStorage.setItem('rememberedUser', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      onSignup({ ...data.user });
    } catch (err) {
      setError('Signup failed.');
    }
  };

  // Reset form fields when switching to login
  const handleSwitchToLogin = () => {
    setName('');
    setUsername('');
    setEmail('');
    setPassword('');
    setRole('member');
    setProfilePic('');
    setError('');
    onSwitchToLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200 p-2 sm:p-4 overflow-x-hidden">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 max-w-md w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6">Sign Up</h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full mb-3 sm:mb-4 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
        />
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
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          className="w-full mb-3 sm:mb-4 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
        >
          <option value="member">Family Member</option>
          <option value="head">Head of Family</option>
          <option value="individual">Individual Use</option>
        </select>
        <input
          type="text"
          placeholder="Profile Initial (optional)"
          value={profilePic}
          onChange={e => setProfilePic(e.target.value.charAt(0).toUpperCase())}
          className="w-full mb-4 sm:mb-6 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
          maxLength={1}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition duration-200 mb-2 text-base"
        >
          Sign Up
        </button>
        <button
          type="button"
          className="w-full text-blue-600 hover:underline text-sm"
          onClick={handleSwitchToLogin}
        >
          Already have an account? Log in
        </button>
      </form>
    </div>
  );
}
