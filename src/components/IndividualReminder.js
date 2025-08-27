import React, { useState } from 'react';

export default function IndividualReminder({ user, onLogout }) {
  const [reminders, setReminders] = useState([
    { id: 1, text: 'Buy groceries', done: false },
    { id: 2, text: 'Call Mom', done: false },
  ]);
  const [input, setInput] = useState('');

  const addReminder = () => {
    if (!input.trim()) return;
    setReminders([
      ...reminders,
      { id: Date.now(), text: input, done: false }
    ]);
    setInput('');
  };

  const toggleDone = (id) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, done: !r.done } : r));
  };

  const removeReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name || 'User'}!</h1>
        <h2 className="text-lg font-semibold mb-2">Your Reminders</h2>
        <ul className="mb-4">
          {reminders.map(r => (
            <li key={r.id} className="flex items-center gap-2 mb-1">
              <input type="checkbox" checked={r.done} onChange={() => toggleDone(r.id)} />
              <span className={r.done ? 'line-through text-gray-400' : ''}>{r.text}</span>
              <button onClick={() => removeReminder(r.id)} className="text-xs text-red-500">Remove</button>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Add a reminder"
            className="border rounded px-2 py-1 flex-1"
          />
          <button onClick={addReminder} className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
        </div>
        <button onClick={onLogout} className="mt-2 bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded-lg">Logout</button>
      </div>
    </div>
  );
}
