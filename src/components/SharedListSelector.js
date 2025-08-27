import React, { useState } from 'react';

export default function SharedListSelector({ sharedLists, selected, onSelect }) {
  return (
  <div className="flex gap-2 mb-4 mt-4 sm:mt-6 overflow-x-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 -mx-2 px-2">
      {sharedLists.map(list => (
        <button
          key={list.id}
          onClick={() => onSelect(list.id)}
          className={`flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition border-2 ${selected === list.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'}`}
        >
          {list.name}
        </button>
      ))}
    </div>
  );
}
