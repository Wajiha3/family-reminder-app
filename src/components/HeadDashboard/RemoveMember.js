import React from 'react';

export default function RemoveMember({ members, onRemove }) {
  return (
    <div className="mb-4">
      <h3 className="font-semibold mb-2">Remove Member</h3>
      <ul>
        {members.map(m => (
          <li key={m.id} className="flex items-center gap-2 mb-1">
            <span>{m.name}</span>
            <button
              className="bg-red-500 text-white px-2 py-0.5 rounded text-xs"
              onClick={() => onRemove(m.id)}
              disabled={m.role === 'head'}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
