import React, { useState } from 'react';




export default function EditProfileForm({ user, onClose, onSave }) {
  const [username, setUsername] = useState(user.username || '');
  const [email, setEmail] = useState(user.email);
  const [msg, setMsg] = useState('');
  const [profilePic, setProfilePic] = useState(user.profilePic || '');
  const [uploading, setUploading] = useState(false);

  const handlePicChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('profilePic', file);
    formData.append('userId', user.id || user._id);
    try {
      const res = await fetch('/api/profile/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.profilePic) {
        setProfilePic(data.profilePic);
        if (onSave) onSave({ ...user, profilePic: data.profilePic });
        setMsg('Profile picture updated!');
      } else {
        setMsg(data.error || 'Upload failed');
      }
    } catch (err) {
      setMsg('Upload failed');
    }
    setUploading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username) {
      setMsg('Username is required.');
      return;
    }
    if (onSave) onSave({ ...user, username, email, profilePic });
    setMsg('Profile updated!');
    setTimeout(() => { setMsg(''); onClose(); }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
      <div className="relative h-20 w-20 mb-2">
        {profilePic ? (
          <img src={profilePic} alt="Profile" className="h-20 w-20 rounded-full object-cover" />
        ) : (
          <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-3xl">{username.charAt(0).toUpperCase()}</div>
        )}
        <label className="absolute bottom-2 right-2 bg-white rounded-full p-1 shadow cursor-pointer border border-gray-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13h3l8-8a2.828 2.828 0 00-4-4l-8 8v3h3z" /></svg>
          <input type="file" accept="image/*" className="hidden" onChange={handlePicChange} disabled={uploading} />
        </label>
      </div>
      <input
        type="text"
        value={username}
        onChange={e => setUsername(e.target.value)}
        className="border rounded px-3 py-2 w-full"
        placeholder="Username"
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
      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full">Save</button>
      {msg && <div className="text-green-600 text-sm mt-2">{msg}</div>}
    </form>
  );
}
