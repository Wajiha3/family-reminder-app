import React, { useState } from 'react';

export default function AccountSettings({ user, onClose }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/account/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id || user._id,
          currentPassword,
          newPassword
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Password change failed');
      setMsg('Password updated!');
      setTimeout(() => { setMsg(''); onClose(); }, 1000);
    } catch (err) {
      setMsg(err.message);
    }
    setLoading(false);
  };

  const handleAccountUpdate = async (e) => {
    e.preventDefault();
    setMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/account/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id || user._id,
          name,
          email
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed');
      setMsg('Account info updated!');
      setTimeout(() => { setMsg(''); onClose(); }, 1000);
    } catch (err) {
      setMsg(err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Account Settings</h2>
      <form onSubmit={handleAccountUpdate} className="flex flex-col gap-4 mb-6">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border rounded px-3 py-2 w-full"
          placeholder="Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border rounded px-3 py-2 w-full"
          placeholder="Email"
          required
        />
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full" disabled={loading}>{loading ? 'Saving...' : 'Update Info'}</button>
      </form>
      <form onSubmit={handlePasswordChange} className="flex flex-col gap-4">
        <input
          type="password"
          value={currentPassword}
          onChange={e => setCurrentPassword(e.target.value)}
          className="border rounded px-3 py-2 w-full"
          placeholder="Current Password"
          required
        />
        <input
          type="password"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          className="border rounded px-3 py-2 w-full"
          placeholder="New Password"
          required
        />
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full" disabled={loading}>{loading ? 'Changing...' : 'Change Password'}</button>
        {msg && <div className="text-green-600 text-sm mt-2">{msg}</div>}
      </form>
    </div>
  );
}
