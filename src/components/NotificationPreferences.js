import React, { useState, useEffect } from 'react';

export default function NotificationPreferences({ user, onClose }) {
  const [prefs, setPrefs] = useState({
    assignments: true,
    completions: true,
    announcements: true,
    activity: true,
  });

  useEffect(() => {
    // Load from localStorage for demo
    const saved = localStorage.getItem('notificationPrefs_' + user.username);
    if (saved) setPrefs(JSON.parse(saved));
  }, [user.username]);

  const handleChange = (key) => {
    setPrefs(p => ({ ...p, [key]: !p[key] }));
  };

  const handleSave = () => {
    localStorage.setItem('notificationPrefs_' + user.username, JSON.stringify(prefs));
    onClose();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Notification Preferences</h2>
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={prefs.assignments} onChange={() => handleChange('assignments')} />
          Task assignments
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={prefs.completions} onChange={() => handleChange('completions')} />
          Task completions
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={prefs.announcements} onChange={() => handleChange('announcements')} />
          Announcements
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={prefs.activity} onChange={() => handleChange('activity')} />
          Family activity
        </label>
      </div>
      <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full" onClick={handleSave}>Save</button>
    </div>
  );
}
