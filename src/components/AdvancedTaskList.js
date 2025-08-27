
import React, { useState } from 'react';
import PhotoVerification from './PhotoVerification';
import TaskComments from './TaskComments';

export default function AdvancedTaskList({ tasks, onTaskStatusChange, onSnooze, onAddSubtask, onAttachFile, onEdit, onDelete, familyMembers = [] }) {
  const [search, setSearch] = useState('');
  const [showDetails, setShowDetails] = useState(null);
  const [showPhoto, setShowPhoto] = useState(null);
  const [comments, setComments] = useState({}); // { [taskId]: [{author, text}] }

  const filtered = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  // Helper to get member info
  const getMember = (id) => familyMembers.find(m => m.id === id) || {};

  return (
  <div className="p-2 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-3 sm:mb-4 gap-2 sm:gap-0">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Your Tasks</h2>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks" className="border rounded px-2 py-1 w-full sm:w-auto" />
      </div>
      {filtered.length === 0 ? (
  <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 text-center">
          <p className="text-gray-500">No tasks assigned yet.</p>
        </div>
      ) : (
  <ul className="space-y-3 sm:space-y-4">
          {filtered.map(task => {
            const assigned = getMember(task.assignedTo);
            const creator = getMember(task.createdBy);
            return (
              <li key={task.id} className="bg-white rounded-xl shadow-sm p-3 sm:p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900 flex items-center gap-2">
                      {task.title}
                      {task.status === 'pending-approval' && <span className="ml-2 px-2 py-0.5 text-xs rounded bg-yellow-200 text-yellow-800">Pending Approval</span>}
                      {task.status === 'completed' && <span className="ml-2 px-2 py-0.5 text-xs rounded bg-green-200 text-green-800">Approved</span>}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    <div className="flex gap-2 mt-1 items-center">
                      {task.dueDate && <span className="text-xs text-blue-500">Due: {task.dueDate}</span>}
                      {task.priority && <span className={`text-xs rounded px-2 py-0.5 ${task.priority === 'high' ? 'bg-red-200 text-red-800' : task.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>{task.priority}</span>}
                      {task.points && <span className="text-xs bg-purple-100 text-purple-800 rounded px-2 py-0.5">{task.points} pts</span>}
                    </div>
                    <div className="flex gap-2 mt-2 items-center">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <span className="h-6 w-6 rounded-full bg-blue-200 text-blue-800 flex items-center justify-center font-bold">{assigned.profilePic || '?'}</span>
                        {assigned.name || 'Unassigned'}
                      </span>
                      <span className="text-xs text-gray-400">Assigned by {creator.name || 'Unknown'}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    {/* If task requires photo and not yet submitted, show photo verification */}
                    {task.requirePhoto && !task.photo && showPhoto !== task.id && (
                      <button onClick={() => setShowPhoto(task.id)} className="px-2 py-1 rounded bg-indigo-500 text-white">Submit Photo</button>
                    )}
                    {showPhoto === task.id && (
                      <PhotoVerification onSubmit={file => { onAttachFile(task.id, file); setShowPhoto(null); }} />
                    )}
                    <button
                      onClick={() => {
                        if (task.requirePhoto && !task.photo) {
                          setShowPhoto(task.id);
                        } else {
                          onTaskStatusChange(task.id, task.status === 'completed' ? 'assigned' : (task.status === 'pending-approval' ? 'approved' : 'completed'));
                        }
                      }}
                      className={`px-2 py-1 rounded ${task.status === 'completed' ? 'bg-gray-400 text-white' : task.status === 'pending-approval' ? 'bg-yellow-500 text-white' : 'bg-green-500 text-white'}`}
                    >
                      {task.status === 'completed' ? 'Undo' : task.status === 'pending-approval' ? 'Approve' : (task.requirePhoto && !task.photo ? 'Mark Done (Photo)' : 'Mark Done')}
                    </button>
                    <button onClick={() => setShowDetails(task.id)} className="text-xs text-blue-500">Details</button>
                  </div>
                </div>
                {showDetails === task.id && (
                  <div className="mt-4 border-t pt-2">
                    <div className="flex gap-2 mb-2">
                      <button onClick={() => onSnooze(task.id)} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Snooze</button>
                      <button onClick={() => onEdit(task.id)} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Edit</button>
                      <button onClick={() => onDelete(task.id)} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Delete</button>
                    </div>
                    <div>
                      <strong>Subtasks:</strong>
                      <ul className="ml-4 list-disc">
                        {(task.subtasks || []).map((sub, idx) => <li key={idx}>{sub}</li>)}
                      </ul>
                      <button onClick={() => onAddSubtask(task.id)} className="text-xs text-blue-500 mt-1">+ Add Subtask</button>
                    </div>
                    <div className="mt-2">
                      <strong>Attachments:</strong>
                      <ul className="ml-4 list-disc">
                        {(task.attachments || []).map((file, idx) => <li key={idx}>{file.name || file}</li>)}
                      </ul>
                      <input type="file" onChange={e => onAttachFile(task.id, e.target.files[0])} className="mt-1" />
                    </div>
                    <div className="mt-2">
                      <strong>Notes:</strong>
                      <div className="bg-gray-100 rounded p-2">{task.notes || 'No notes.'}</div>
                    </div>
                    <TaskComments
                      comments={comments[task.id] || []}
                      onAdd={text => setComments(c => ({ ...c, [task.id]: [...(c[task.id] || []), { author: 'You', text }] }))}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
