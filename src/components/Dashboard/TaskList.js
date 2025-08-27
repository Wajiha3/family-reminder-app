import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onTaskUpdate, userRole }) => {
  const pendingTasks = tasks.filter(task => task.status === 'assigned' || task.status === 'in-progress');
  const completedTasks = tasks.filter(task => task.status === 'completed');

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Tasks</h2>
      
      {pendingTasks.length === 0 && completedTasks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No tasks assigned</h3>
          <p className="mt-2 text-gray-500">You don't have any tasks assigned to you yet.</p>
        </div>
      ) : (
        <>
          {pendingTasks.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">To Do</h3>
              <div className="space-y-4">
                {pendingTasks.map(task => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onTaskUpdate={onTaskUpdate}
                    userRole={userRole}
                  />
                ))}
              </div>
            </div>
          )}
          
          {completedTasks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Completed</h3>
              <div className="space-y-4">
                {completedTasks.map(task => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onTaskUpdate={onTaskUpdate}
                    userRole={userRole}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TaskList;