import React, { useState } from 'react';
import SharedListSelector from './SharedListSelector';

export default function AdvancedTaskAssignment({ familyMembers, onAssignTask, sharedLists = [], tasks = [], currentUser }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignTo: '',
    priority: 'medium',
    dueDate: '',
    recurrence: '',
    notes: '',
    subtasks: [''],
    attachments: [],
    list: sharedLists[0]?.id || 'chores'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleListSelect = (listId) => {
    setFormData({ ...formData, list: listId });
  };

  const handleSubtaskChange = (idx, value) => {
    const newSubs = [...formData.subtasks];
    newSubs[idx] = value;
    setFormData({ ...formData, subtasks: newSubs });
  };

  const addSubtask = () => {
    setFormData({ ...formData, subtasks: [...formData.subtasks, ''] });
  };

  const removeSubtask = (idx) => {
    setFormData({ ...formData, subtasks: formData.subtasks.filter((_, i) => i !== idx) });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, attachments: Array.from(e.target.files) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAssignTask(formData);
    setFormData({ title: '', description: '', assignTo: '', priority: 'medium', dueDate: '', recurrence: '', notes: '', subtasks: [''], attachments: [] });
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
          <SharedListSelector sharedLists={sharedLists} selected={formData.list} onSelect={handleListSelect} />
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
          <input name="recurrence" value={formData.recurrence} onChange={handleInputChange} placeholder="Recurrence (e.g. Every Monday)" className="w-full mb-3 px-4 py-2 border rounded" />
          <textarea name="notes" value={formData.notes} onChange={handleInputChange} placeholder="Additional Notes" className="w-full mb-3 px-4 py-2 border rounded" />
          <div className="mb-3">
            <label className="block mb-1 font-semibold">Subtasks</label>
            {formData.subtasks.map((sub, idx) => (
              <div key={idx} className="flex gap-2 mb-1">
                <input value={sub} onChange={e => handleSubtaskChange(idx, e.target.value)} className="border rounded px-2 py-1 flex-1" placeholder={`Subtask ${idx + 1}`} />
                {formData.subtasks.length > 1 && <button type="button" onClick={() => removeSubtask(idx)} className="text-red-500">Remove</button>}
              </div>
            ))}
            <button type="button" onClick={addSubtask} className="text-blue-500 text-xs mt-1">+ Add Subtask</button>
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-semibold">Attachments</label>
            <input type="file" multiple onChange={handleFileChange} className="w-full" />
          </div>
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={() => setIsFormOpen(false)} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">Cancel</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">Assign</button>
          </div>
        </form>
      )}

      {/* List of tasks assigned by the head */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Tasks You Assigned</h3>
        <ul className="space-y-2">
          {tasks.filter(t => t.createdBy === currentUser?.id).map(task => {
            const member = familyMembers.find(m => m.id === task.assignedTo);
            return (
              <li key={task.id} className="bg-white rounded shadow p-3 flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <span className="font-medium text-gray-900">{task.title}</span>
                  <span className="ml-2 text-xs text-gray-500">to {member?.name || 'Unknown'}</span>
                  <span className="ml-2 text-xs rounded px-2 py-0.5 bg-gray-100 text-gray-700">{task.status}</span>
                </div>
                <div className="text-xs text-gray-400 mt-1 md:mt-0">Due: {task.dueDate || 'N/A'}</div>
              </li>
            );
          })}
          {tasks.filter(t => t.createdBy === currentUser?.id).length === 0 && (
            <li className="text-gray-400">No tasks assigned yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
