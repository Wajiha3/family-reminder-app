import React, { useState } from 'react';

const NotesSection = ({ notes, onSaveNote }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState(notes || '');

  const handleSave = () => {
    onSaveNote(currentNote);
    setIsEditing(false);
  };

  return (
  <div className="p-2 sm:p-6">
  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Personal Notes</h2>
      {!isEditing ? (
        <div>
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 min-h-32 mb-3 sm:mb-4">
            {notes ? <p className="text-gray-800 whitespace-pre-wrap">{notes}</p> : <span className="text-gray-500">No notes yet.</span>}
          </div>
          <button onClick={() => setIsEditing(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg">Edit</button>
        </div>
      ) : (
        <div>
          <textarea
            value={currentNote}
            onChange={e => setCurrentNote(e.target.value)}
            className="w-full h-32 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3 sm:mb-4 text-base"
            placeholder="Write your personal notes here..."
          />
          <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg mr-2">Save</button>
          <button onClick={() => setIsEditing(false)} className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg">Cancel</button>
        </div>
      )}
    </div>
  );
};

export default NotesSection;
