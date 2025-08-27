import React, { useState } from 'react';

export default function BroadcastAnnouncement({ onSend }) {
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState('normal');
  const [show, setShow] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    onSend({ message, priority });
    setMessage('');
    setPriority('normal');
    setShow(false);
  };

  return (
    <>
      <button onClick={() => setShow(true)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold">Broadcast Announcement</button>
      {show && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 max-w-md w-full relative">
            <button onClick={() => setShow(false)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-white">✕</button>
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Family Announcement</h2>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your announcement..."
              className="w-full h-24 border rounded px-3 py-2 mb-4"
            />
            <div className="mb-4">
              <label className="mr-2 font-semibold">Priority:</label>
              <select value={priority} onChange={e => setPriority(e.target.value)} className="border rounded px-2 py-1">
                <option value="normal">Normal</option>
                <option value="high">High (urgent)</option>
              </select>
            </div>
            <button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">Send</button>
          </div>
        </div>
      )}
    </>
  );
}
