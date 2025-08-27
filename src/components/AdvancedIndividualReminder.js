import React, { useState } from 'react';

// Helper for NLP parsing (very basic demo)
function parseNLP(input) {
  // Example: "Call dentist next Thursday at 2pm" => { text, date, time }
  // This is a placeholder; real NLP would use a library or API
  const dateMatch = input.match(/(tomorrow|next [a-zA-Z]+|\d{1,2}\/\d{1,2}|\d{1,2}-\d{1,2}|\d{4}-\d{2}-\d{2})/i);
  const timeMatch = input.match(/\d{1,2}:\d{2}(am|pm)?/i);
  return {
    text: input,
    date: dateMatch ? dateMatch[0] : '',
    time: timeMatch ? timeMatch[0] : '',
  };
}

const defaultLists = [
  { id: 'inbox', name: 'Inbox' },
  { id: 'work', name: 'Work' },
  { id: 'home', name: 'Home' },
  { id: 'shopping', name: 'Shopping' },
];

export default function AdvancedIndividualReminder({ user, onLogout }) {
  const [reminders, setReminders] = useState([]);
  const [input, setInput] = useState('');
  const [selectedList, setSelectedList] = useState('inbox');
  const [lists, setLists] = useState(defaultLists);
  const [showAddList, setShowAddList] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState('light');

  // Add reminder with NLP
  const addReminder = () => {
    if (!input.trim()) return;
    const parsed = parseNLP(input);
    setReminders([
      ...reminders,
      {
        id: Date.now(),
        text: parsed.text,
        done: false,
        date: parsed.date,
        time: parsed.time,
        list: selectedList,
        priority: 'medium',
        subtasks: [],
        notes: '',
        attachments: [],
      },
    ]);
    setInput('');
  };

  // ...other handlers (toggleDone, remove, snooze, addSubtask, etc.)
  const toggleDone = (id) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, done: !r.done } : r));
  };
  const removeReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };
  const addList = () => {
    if (!newListName.trim()) return;
    setLists([...lists, { id: newListName.toLowerCase().replace(/\s+/g, '-'), name: newListName }]);
    setNewListName('');
    setShowAddList(false);
  };
  const filteredReminders = reminders.filter(r =>
    (selectedList === 'all' || r.list === selectedList) &&
    (search === '' || r.text.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-2xl w-full">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Welcome, {user?.name || 'User'}!</h1>
          <button onClick={onLogout} className="bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded-lg">Logout</button>
        </div>
        <div className="flex gap-2 mb-4">
          <select value={selectedList} onChange={e => setSelectedList(e.target.value)} className="border rounded px-2 py-1">
            <option value="all">All Lists</option>
            {lists.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
          <button onClick={() => setShowAddList(true)} className="bg-blue-500 text-white px-3 py-1 rounded">+ List</button>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search reminders"
            className="border rounded px-2 py-1 flex-1"
          />
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-3 py-1 rounded">{theme === 'light' ? '🌙' : '☀️'}</button>
        </div>
        {showAddList && (
          <div className="mb-4 flex gap-2">
            <input value={newListName} onChange={e => setNewListName(e.target.value)} placeholder="List name" className="border rounded px-2 py-1" />
            <button onClick={addList} className="bg-green-500 text-white px-3 py-1 rounded">Add</button>
            <button onClick={() => setShowAddList(false)} className="bg-gray-300 px-3 py-1 rounded">Cancel</button>
          </div>
        )}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. Call dentist next Thursday at 2pm"
            className="border rounded px-2 py-1 flex-1"
            onKeyDown={e => e.key === 'Enter' && addReminder()}
          />
          <button onClick={addReminder} className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
        </div>
        <ul className="mb-4 divide-y divide-gray-200 dark:divide-gray-700">
          {filteredReminders.map(r => (
            <li key={r.id} className="flex items-center gap-2 py-2">
              <input type="checkbox" checked={r.done} onChange={() => toggleDone(r.id)} />
              <span className={r.done ? 'line-through text-gray-400' : ''}>{r.text}</span>
              {r.date && <span className="ml-2 text-xs text-blue-500">{r.date}</span>}
              {r.time && <span className="ml-2 text-xs text-purple-500">{r.time}</span>}
              <button onClick={() => removeReminder(r.id)} className="text-xs text-red-500">Remove</button>
            </li>
          ))}
        </ul>
        {filteredReminders.length === 0 && <div className="text-gray-500 text-center">No reminders found.</div>}
      </div>
    </div>
  );
}
