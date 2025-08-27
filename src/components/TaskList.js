import React from 'react';

const TaskList = ({ tasks }) => (
  <div className="p-6">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Tasks</h2>
    {tasks.length === 0 ? (
      <div className="bg-white rounded-xl shadow-sm p-6 text-center">
        <p className="text-gray-500">No tasks assigned yet.</p>
      </div>
    ) : (
      <ul className="space-y-4">
        {tasks.map(task => (
          <li key={task.id} className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-medium text-gray-900">{task.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
              </div>
              <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">{task.status}</span>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default TaskList;
