import React, { useState } from 'react';

const FamilySetup = ({ onSetupComplete }) => {
  const [familyName, setFamilyName] = useState('');
  const [members, setMembers] = useState([]);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('member');
  const [step, setStep] = useState(1); // 1: Family info, 2: Add members, 3: Invite

  const addMember = () => {
    if (email && role) {
      setMembers([...members, { email, role }]);
      setEmail('');
      setRole('member');
    }
  };

  const removeMember = (index) => {
    const newMembers = [...members];
    newMembers.splice(index, 1);
    setMembers(newMembers);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Family Setup
        </h1>
        
        {step === 1 && (
          <div className="mt-6">
            <label className="block text-gray-700 font-medium mb-2">
              Family Name
            </label>
            <input
              type="text"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your family name"
            />
            
            <button
              onClick={() => setStep(2)}
              disabled={!familyName}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg mt-6 transition duration-200"
            >
              Continue
            </button>
          </div>
        )}
        
        {step === 2 && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Add Family Members
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter member's email"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="member">Member</option>
                  <option value="head">Head of Family</option>
                </select>
              </div>
              
              <button
                onClick={addMember}
                disabled={!email}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Add Member
              </button>
            </div>
            
            {members.length > 0 && (
              <div className="mt-6">
                <h3 className="font-medium text-gray-700 mb-2">Family Members</h3>
                <ul className="space-y-2">
                  {members.map((member, index) => (
                    <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                      <div>
                        <span className="font-medium">{member.email}</span>
                        <span className="text-sm text-gray-600 ml-2">({member.role})</span>
                      </div>
                      <button
                        onClick={() => removeMember(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
              >
                Continue
              </button>
            </div>
          </div>
        )}
        
        {step === 3 && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Invite Your Family
            </h2>
            
            <p className="text-gray-600 mb-6">
              Invitations will be sent to the email addresses you provided. Family members can join using these invitations.
            </p>
            
            <button
              onClick={onSetupComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
            >
              Send Invitations & Complete Setup
            </button>
            
            <button
              onClick={() => setStep(2)}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg mt-4 transition duration-200"
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FamilySetup;