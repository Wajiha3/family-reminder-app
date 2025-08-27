import React, { useState } from 'react';

export default function AddMember({ onAdd }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('member');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, role });
    setName('');
    setRole('member');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center mb-4">
      <input
        type="text"
        placeholder="Member name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border rounded px-2 py-1"
      />
      <select value={role} onChange={e => setRole(e.target.value)} className="border rounded px-2 py-1">
        <option value="member">Member</option>
        <option value="head">Head</option>
      </select>
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
    </form>
  );
}
