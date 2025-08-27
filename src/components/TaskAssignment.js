import React, { useState } from 'react';

const TaskAssignment = ({ familyMembers, onAssignTask }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignTo: '',
    priority: 'medium',
    dueDate: '',
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAssignTask(formData);
    setFormData({ title: '', description: '', assignTo: '', priority: 'medium', dueDate: '', notes: '' });
    setIsFormOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Assign Tasks</h2>
        <button onClick={() => setIsFormOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg">New Task</button>
      </div>
      {isFormOpen && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mb-6">
          <input name="title" value={formData.title} onChange={handleInputChange} placeholder="Task Title" className="w-full mb-3 px-4 py-2 border rounded" required />
          <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" className="w-full mb-3 px-4 py-2 border rounded" required />
          <select name="assignTo" value={formData.assignTo} onChange={handleInputChange} className="w-full mb-3 px-4 py-2 border rounded" required>
            <option value="">Assign To</option>
            {familyMembers.filter(m => m.role !== 'head').map(member => (
              <option key={member.id} value={member.id}>{member.name}</option>
            ))}
          </select>
          <select name="priority" value={formData.priority} onChange={handleInputChange} className="w-full mb-3 px-4 py-2 border rounded">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input name="dueDate" type="date" value={formData.dueDate} onChange={handleInputChange} className="w-full mb-3 px-4 py-2 border rounded" />
          <textarea name="notes" value={formData.notes} onChange={handleInputChange} placeholder="Additional Notes" className="w-full mb-3 px-4 py-2 border rounded" />
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={() => setIsFormOpen(false)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">Cancel</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">Assign</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TaskAssignment;
