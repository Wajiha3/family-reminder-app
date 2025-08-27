import React, { useState } from 'react';

export default function TaskComments({ comments = [], onAdd }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (!input.trim()) return;
    onAdd(input);
    setInput('');
  };

  return (
    <div className="mt-4">
      <h4 className="font-semibold mb-2">Comments</h4>
      <ul className="mb-2 max-h-32 overflow-y-auto">
        {comments.map((c, i) => (
          <li key={i} className="mb-1 text-sm text-gray-700 bg-gray-100 rounded px-2 py-1">
            <span className="font-bold text-blue-600 mr-2">{c.author}:</span> {c.text}
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a comment..."
          className="border rounded px-2 py-1 flex-1"
        />
        <button onClick={handleAdd} className="bg-blue-500 text-white px-3 py-1 rounded">Send</button>
      </div>
    </div>
  );
}
