
import React, { useRef, useState } from 'react';
import EditProfileForm from './EditProfileForm';
import NotificationPreferences from './NotificationPreferences';
import AccountSettings from './AccountSettings';



const Header = ({ user, familyName, onLogout, notifications, onMarkAllRead }) => {
  // All modal state at top level
  // Use a single modal state for overlays
  const [modal, setModal] = useState(null); // null | 'notifications' | 'settings' | 'profile' | 'editProfile' | 'notificationPrefs' | 'accountSettings'

  // Debug: log modal state changes
  React.useEffect(() => {
    console.log('[Header] Modal state changed:', modal);
  }, [modal]);
  const notifRef = useRef();
  const settingsRef = useRef();

  // Close dropdowns on outside click
  React.useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target) && modal === 'notifications') setModal(null);
      if (settingsRef.current && !settingsRef.current.contains(e.target) && modal === 'settings') setModal(null);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [modal]);



  const unreadCount = notifications?.filter(n => !n.read).length || 0;

  // No theme switcher


  // Fallbacks for missing user fields (but always render icons and modals)
  const profilePic = user?.profilePic || user?.name?.charAt(0).toUpperCase() || '?';
  const username = user?.username || user?.name || 'User';


  return (
    <>
      <header className="backdrop-blur-md bg-white/60 border-b border-transparent shadow-md p-4 flex flex-row justify-between items-center relative w-full overflow-x-hidden">
        <div className="flex items-center gap-3 sm:gap-4">
          <button onClick={() => { console.log('[Header] Profile button clicked'); setModal('profile'); }} className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-extrabold shadow-md border-2 border-white focus:outline-none">
            <span className="text-white text-xl">{profilePic}</span>
          </button>
          <h1 className="font-extrabold text-blue-700 text-lg sm:text-xl mt-0 truncate max-w-[120px] sm:max-w-xs drop-shadow">{username}</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button onClick={() => { console.log('[Header] Notification bell clicked'); setModal(modal === 'notifications' ? null : 'notifications'); }} className="relative focus:outline-none" aria-label="Show notifications">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{unreadCount}</span>
              )}
            </button>
          </div>
          {/* Settings */}
          <div className="relative" ref={settingsRef}>
            <button onClick={() => { console.log('[Header] Settings button clicked'); setModal(modal === 'settings' ? null : 'settings'); }} className="focus:outline-none" aria-label="Show settings">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6.364 1.636l-.707.707M20 12h-1m-1.636 6.364l-.707-.707M12 20v-1m-6.364-1.636l.707-.707M4 12h1m1.636-6.364l.707.707" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {/* Modals and overlays rendered outside header for true overlay */}
  {modal === 'notifications' && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-end">
          <div className="fixed top-16 right-4 w-80 bg-white dark:bg-gray-800 shadow-2xl rounded-xl max-h-96 overflow-y-auto border border-blue-200">
            <div className="flex justify-between items-center px-4 py-2 border-b">
              <span className="font-semibold text-gray-900 dark:text-white">Notifications</span>
              <button onClick={onMarkAllRead} className="text-xs text-blue-600 hover:underline">Mark all as read</button>
            </div>
            {notifications?.length === 0 ? (
              <div className="p-4 text-gray-500 text-center">No notifications</div>
            ) : (
              <ul>
                {notifications.map(n => (
                  <li key={n.id} className={`px-4 py-2 border-b last:border-b-0 ${n.read ? 'bg-gray-50 dark:bg-gray-900' : 'bg-blue-50 dark:bg-blue-900'}`}
                      style={{ color: n.read ? '#111' : '#111', background: n.read ? '' : '' }}>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-900 dark:text-white">{n.message}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-300 ml-2">{new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
      {/* Only one modal rendered at a time */}
      {modal && (
        modal === 'settings' ? (
          <div className="fixed inset-0 z-[9999] flex items-start justify-end" onClick={() => setModal(null)}>
            <div className="top-16 right-4 w-56 sm:w-64 bg-white dark:bg-gray-800 shadow-2xl rounded-xl text-base border border-blue-200 mt-16 mr-4 fixed" onClick={e => e.stopPropagation()}>
              <div className="px-4 py-3 border-b font-semibold text-gray-900 dark:text-white">Settings</div>
              <ul className="divide-y divide-gray-100">
                <li className="px-4 py-2 hover:bg-blue-500 hover:text-white cursor-pointer text-gray-900 dark:text-white" onClick={e => { e.stopPropagation(); setModal('profile'); }}>View Profile</li>
                <li className="px-4 py-2 hover:bg-blue-500 hover:text-white cursor-pointer text-gray-900 dark:text-white" onClick={e => { e.stopPropagation(); setModal('notificationPrefs'); }}>Notification Preferences</li>
                <li className="px-4 py-2 hover:bg-blue-500 hover:text-white cursor-pointer text-gray-900 dark:text-white" onClick={e => { e.stopPropagation(); setModal('accountSettings'); }}>Account Settings</li>
                <li className="px-4 py-2 hover:bg-red-100 hover:text-red-700 cursor-pointer text-red-600 dark:text-red-400" onClick={e => { e.stopPropagation(); onLogout(); }}>Logout</li>
              </ul>
            </div>
          </div>
        ) : modal === 'profile' ? (
          <div className="fixed inset-0 bg-black bg-opacity-40 z-[9999] flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative flex flex-col items-center">
              <button onClick={() => setModal(null)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700">✕</button>
              <div className="flex flex-col items-center w-full">
                <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-3xl mb-4">{user.profilePic}</div>
                <h2 className="text-2xl font-bold mb-2 text-gray-800">{user.username}</h2>
                <p className="text-gray-600 mb-2">{user.email}</p>
                <p className="text-gray-500 mb-4">Role: {user.role}</p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mb-2" onClick={() => setModal('editProfile')}>Edit Profile</button>
                <button className="bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded" onClick={onLogout}>Logout</button>
              </div>
            </div>
          </div>
        ) : modal === 'editProfile' ? (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 max-w-md w-full relative">
              <button onClick={() => setModal(null)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-white">✕</button>
              <EditProfileForm user={user} onClose={() => setModal(null)} onSave={updatedUser => { if (typeof window !== 'undefined' && window.setUser) window.setUser(updatedUser); }} />
            </div>
          </div>
        ) : modal === 'notificationPrefs' ? (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 max-w-md w-full relative">
              <button onClick={() => setModal(null)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-white">✕</button>
              <NotificationPreferences user={user} onClose={() => setModal(null)} />
            </div>
          </div>
        ) : modal === 'accountSettings' ? (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 max-w-md w-full relative">
              <button onClick={() => setModal(null)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-white">✕</button>
              <AccountSettings user={user} onClose={() => setModal(null)} />
            </div>
          </div>
        ) : null
      )}
    </>
  );
}

export default Header;
