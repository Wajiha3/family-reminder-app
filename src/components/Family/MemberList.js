import React from 'react';
import MemberItem from './MemberItem';

const MemberList = ({ members, currentUser, currentUserRole, onRemove }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Family Members</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map(member => (
          <MemberItem 
            key={member.id} 
            member={member} 
            isCurrentUser={member.id === currentUser.id}
            currentUserRole={currentUserRole}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
};

export default MemberList;