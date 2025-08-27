import React from 'react';

const MemberItem = ({ member, isCurrentUser, currentUserRole, onRemove }) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm p-4 flex items-center ${isCurrentUser ? 'ring-2 ring-blue-500' : ''}`}>
      <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold mr-4 text-lg">
        {member.name.charAt(0)}
      </div>
      <div className="flex-1">
        <h3 className="font-medium text-gray-900">
          {member.name} {isCurrentUser && '(You)'}
        </h3>
        <p className="text-sm text-gray-600">{member.role}</p>
      </div>
  {/* Removed member.status display */}
      {currentUserRole === 'head' && !isCurrentUser && (
        <button
          onClick={() => onRemove(member)}
          className="ml-4 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default MemberItem;