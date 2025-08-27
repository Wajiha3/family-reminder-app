import React from 'react';

const OnboardingPage = ({ onSelectMode }) => {
  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200 p-2 sm:p-4 overflow-x-hidden">
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 max-w-md w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-2">Welcome!</h1>
        <p className="text-center text-gray-600 mb-6 sm:mb-8">How would you like to use Family Reminder?</p>
        <div className="space-y-3 sm:space-y-4">
          <button
            onClick={() => onSelectMode('family')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 sm:py-4 px-3 sm:px-4 rounded-xl transition duration-200 flex items-center justify-center text-base"
          >
            Family Mode
          </button>
          <button
            onClick={() => onSelectMode('individual')}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 sm:py-4 px-3 sm:px-4 rounded-xl transition duration-200 flex items-center justify-center text-base"
          >
            Individual Mode
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;