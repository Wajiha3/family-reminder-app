import React, { useRef, useState } from 'react';

export default function PhotoVerification({ onSubmit }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const inputRef = useRef();

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    setFile(f);
    if (f) {
      const reader = new FileReader();
      reader.onload = (ev) => setPreview(ev.target.result);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = () => {
    if (file) onSubmit(file);
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <input type="file" accept="image/*" ref={inputRef} onChange={handleFileChange} className="mb-2" />
      {preview && <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-xl border" />}
      <button onClick={handleSubmit} disabled={!file} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50">Submit Photo</button>
    </div>
  );
}
