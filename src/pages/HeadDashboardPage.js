// import FamilyInsights from '../components/FamilyInsights';
import React, { useState } from 'react';
import Header from '../components/Header';
import AdvancedTaskAssignment from '../components/AdvancedTaskAssignment';
import MemberList from '../components/MemberList';
import AddMember from '../components/HeadDashboard/AddMember';
import InviteMember from '../components/HeadDashboard/InviteMember';
import BroadcastAnnouncement from '../components/BroadcastAnnouncement';


const HeadDashboardPage = ({ user, family, onLogout, notifications, onMarkAllRead, onAddMember, onBroadcast, onAssignTask, tasks }) => {
  const [activeTab, setActiveTab] = useState('assign');
  const [showAddModal, setShowAddModal] = useState(false);

  console.log('[HeadDashboardPage Debug] family:', family, 'family._id:', family && family._id);
  if (!family) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200">
      <Header
        user={user}
        familyName={family.name}
        onLogout={onLogout}
        notifications={notifications}
        onMarkAllRead={onMarkAllRead}
      />
      <div className="border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
        <nav className="flex space-x-4 sm:space-x-8 px-2 sm:px-6 text-sm">
          <button onClick={() => setActiveTab('assign')} className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium whitespace-nowrap ${activeTab === 'assign' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-300'}`}>Assign Tasks</button>
          {/* Activity Log tab removed */}
          <button onClick={() => setActiveTab('family')} className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium whitespace-nowrap ${activeTab === 'family' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-300'}`}>Family</button>
          <button onClick={() => setShowAddModal(true)} className="ml-auto bg-green-500 hover:bg-green-600 text-white px-3 sm:px-4 py-2 rounded-lg whitespace-nowrap">+ Add Member</button>
        </nav>
      </div>
      <main className="flex-1 mx-auto w-full max-w-2xl sm:max-w-3xl px-2 sm:px-6 py-4 sm:py-8 rounded-2xl shadow-lg bg-white/90 border border-blue-100 mt-4 mb-4">
        <div className="flex justify-end px-6 pt-4">
          <BroadcastAnnouncement onSend={onBroadcast} />
        </div>
        {activeTab === 'assign' && <AdvancedTaskAssignment familyMembers={family.members} sharedLists={family.sharedLists} onAssignTask={onAssignTask} tasks={tasks} currentUser={user} />}
  {/* Activity Log content removed */}
        {activeTab === 'family' && <MemberList members={family.members} currentUser={user} />}
      </main>
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 max-w-md w-full relative">
            <button onClick={() => setShowAddModal(false)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-white">✕</button>
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Add Family Member</h2>
            {/* <AddMember onAdd={(data) => { onAddMember(data); setShowAddModal(false); }} /> */}
            <div className="mt-4">
              <h3 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">Invite by Email or Link:</h3>
              <InviteMember familyId={family && family._id} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HeadDashboardPage;