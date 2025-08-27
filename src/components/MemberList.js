import React from 'react';

const MemberList = ({ members, currentUser }) => (
  <div className="p-2 sm:p-6">
  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Family Members</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {members.map(member => (
  <div key={member.id} className={`bg-white rounded-xl shadow-sm p-3 sm:p-4 flex items-center ${member.id === currentUser.id ? 'ring-2 ring-blue-500' : ''}`}>
          <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold mr-4 text-lg">
            {member.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-gray-900">{member.name} {member.id === currentUser.id && '(You)'}</h3>
            <p className="text-sm text-gray-600 capitalize">{member.role === 'head' ? 'Head' : 'Member'}</p>
          </div>
          {/* Removed member.status display */}
        </div>
      ))}
    </div>
  </div>
);

export default MemberList;
