import React, { useState } from 'react';

const TaskItem = ({ task, onTaskUpdate, userRole }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  const handleStatusChange = (newStatus) => {
    onTaskUpdate(task.id, { status: newStatus });
  };
  
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'assigned': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-blue-500">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{task.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{task.description}</p>
          
          <div className="flex flex-wrap gap-2 mt-3">
            {task.priority && (
              <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            )}
            <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(task.status)}`}>
              {task.status.replace('-', ' ').charAt(0).toUpperCase() + task.status.replace('-', ' ').slice(1)}
            </span>
            {task.dueDate && (
              <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
        
        {userRole === 'member' && task.status !== 'completed' && (
          <div className="flex space-x-2 ml-4">
            {task.status === 'assigned' && (
              <button
                onClick={() => handleStatusChange('in-progress')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
              >
                Start
              </button>
            )}
            {task.status === 'in-progress' && (
              <button
                onClick={() => handleStatusChange('completed')}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm"
              >
                Complete
              </button>
            )}
          </div>
        )}
        {userRole === 'head' && (
          <div className="flex space-x-2 ml-4">
            <button
              onClick={() => onTaskUpdate(task.id, { action: 'edit' })}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onTaskUpdate(task.id, { action: 'delete' })}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
            >
              Delete
            </button>
          </div>
        )}
      </div>
      
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="text-blue-600 text-sm mt-3 flex items-center"
      >
        {showDetails ? 'Hide Details' : 'Show Details'}
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform ${showDetails ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {showDetails && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned By</h4>
              <p className="text-sm text-gray-900">{task.assignedBy}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned On</h4>
              <p className="text-sm text-gray-900">{new Date(task.assignedDate).toLocaleDateString()}</p>
            </div>
            {task.dueDate && (
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</h4>
                <p className="text-sm text-gray-900">{new Date(task.dueDate).toLocaleDateString()}</p>
              </div>
            )}
          </div>
          
          {task.notes && (
            <div className="mt-4">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Notes</h4>
              <p className="text-sm text-gray-900 mt-1">{task.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskItem;