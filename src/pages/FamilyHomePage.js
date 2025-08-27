import React, { useState } from 'react';

import Header from '../components/Header';
import AdvancedTaskList from '../components/AdvancedTaskList';
import NotesSection from '../components/NotesSection';
import MemberList from '../components/MemberList';
import SharedListSelector from '../components/SharedListSelector';
import InviteMember from '../components/HeadDashboard/InviteMember';

const FamilyHomePage = ({ user, family, onLogout, notifications, onMarkAllRead, tasks = [], onTaskStatusChange, notes, onSaveNote }) => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [selectedList, setSelectedList] = useState('personal');

  // Build list options: personal + shared
  const listOptions = [
    { id: 'personal', name: 'My List' },
    ...((family && family.sharedLists) ? family.sharedLists : [])
  ];
  // Filter tasks by list and permissions
  const filteredTasks = tasks.filter(t => {
    if (selectedList === 'personal') {
      return t.assignedTo === user.id && (!t.list || t.list === 'personal');
    }
    // Shared list: show if user is assigned or if list is shared
    return t.list === selectedList && (t.assignedTo === user.id || user.role === 'head');
  });

  return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200">
      <Header
        user={user}
        familyName={family ? family.name : ''}
        onLogout={onLogout}
        notifications={notifications}
        onMarkAllRead={onMarkAllRead}
      />
      <div className="border-b border-gray-200 overflow-x-auto">
        <nav className="flex space-x-4 sm:space-x-8 px-2 sm:px-6 text-sm">
          <button onClick={() => setActiveTab('tasks')} className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium whitespace-nowrap ${activeTab === 'tasks' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>My Tasks</button>
          <button onClick={() => setActiveTab('notes')} className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium whitespace-nowrap ${activeTab === 'notes' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Notes</button>
          <button onClick={() => setActiveTab('family')} className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium whitespace-nowrap ${activeTab === 'family' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Family</button>
        </nav>
      </div>
  <main className="flex-1 mx-auto w-full max-w-2xl sm:max-w-3xl px-2 sm:px-6 py-4 sm:py-8 rounded-2xl shadow-lg bg-white/90 border border-blue-100 mt-4 mb-4">
        {activeTab === 'tasks' && (
          <>
            <SharedListSelector sharedLists={listOptions} selected={selectedList} onSelect={setSelectedList} />
            <AdvancedTaskList
              tasks={filteredTasks}
              onTaskStatusChange={onTaskStatusChange}
              onSnooze={() => {}}
              onAddSubtask={() => {}}
              onAttachFile={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </>
        )}
        {activeTab === 'notes' && <NotesSection notes={notes} onSaveNote={onSaveNote} />}

  {activeTab === 'family' && family && (
    <>
      {user.role === 'head' && (
        <div className="flex flex-col items-center justify-center py-4">
          <InviteMember familyId={family && family._id} />
        </div>
      )}
      {family.members && family.members.length > 0 ? (
        <MemberList members={family.members} currentUser={user} />
      ) : (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-gray-500 mb-6 text-lg">No family members yet.</div>
        </div>
      )}
    </>
  )}
      </main>
    </div>
  );
};

export default FamilyHomePage;