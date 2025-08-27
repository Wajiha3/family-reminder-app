import React, { useEffect, useState } from 'react';

export default function CategoryManager({ familyId, userId, isHead, onCategoryChange }) {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/categories?familyId=${familyId}`)
      .then(res => res.json())
      .then(setCategories);
  }, [familyId]);

  const handleAdd = async () => {
    setError('');
    if (!newCategory) return;
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newCategory, familyId, userId })
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || 'Error adding category');
    setCategories([...categories, data]);
    setNewCategory('');
    onCategoryChange && onCategoryChange([...categories, data]);
  };

  const handleEdit = async (id) => {
    setError('');
    if (!editName) return;
    const res = await fetch(`/api/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editName })
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || 'Error editing category');
    setCategories(categories.map(cat => cat._id === id ? data : cat));
    setEditId(null);
    setEditName('');
    onCategoryChange && onCategoryChange(categories.map(cat => cat._id === id ? data : cat));
  };

  const handleDelete = async (id) => {
    setError('');
    const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    if (!res.ok) return setError('Error deleting category');
    setCategories(categories.filter(cat => cat._id !== id));
    onCategoryChange && onCategoryChange(categories.filter(cat => cat._id !== id));
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-2">Task Categories</h3>
      {isHead && (
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newCategory}
            onChange={e => setNewCategory(e.target.value)}
            placeholder="Add new category"
            className="border rounded px-2 py-1 flex-1"
          />
          <button onClick={handleAdd} className="bg-blue-500 text-white px-3 py-1 rounded">Add</button>
        </div>
      )}
      {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
      <ul className="space-y-1">
        {categories.map(cat => (
          <li key={cat._id} className="flex items-center gap-2">
            {editId === cat._id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="border rounded px-2 py-1"
                />
                <button onClick={() => handleEdit(cat._id)} className="bg-green-500 text-white px-2 py-1 rounded text-xs">Save</button>
                <button onClick={() => { setEditId(null); setEditName(''); }} className="bg-gray-300 px-2 py-1 rounded text-xs">Cancel</button>
              </>
            ) : (
              <>
                <span>{cat.name}</span>
                {isHead && (
                  <>
                    <button onClick={() => { setEditId(cat._id); setEditName(cat.name); }} className="bg-yellow-500 text-white px-2 py-1 rounded text-xs">Edit</button>
                    <button onClick={() => handleDelete(cat._id)} className="bg-red-500 text-white px-2 py-1 rounded text-xs">Delete</button>
                  </>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
