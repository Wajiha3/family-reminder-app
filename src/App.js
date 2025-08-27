import './App.css';
import React, { useState, useEffect } from 'react';

import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import OnboardingPage from './pages/OnboardingPage';
import FamilyHomePage from './pages/FamilyHomePage';
import HeadDashboardPage from './pages/HeadDashboardPage';
import AddMember from './components/HeadDashboard/AddMember';
import RemoveMember from './components/HeadDashboard/RemoveMember';
import AdvancedIndividualReminder from './components/AdvancedIndividualReminder';
import AcceptInvitePage from './pages/AcceptInvitePage';

// Helper to check if a string is a valid MongoDB ObjectId
function isValidObjectId(id) {
  return typeof id === 'string' && id.length === 24 && /^[a-fA-F0-9]+$/.test(id);
}

function App() {
  // All hooks must be called unconditionally at the top
  // Only read from localStorage on first mount
  const [user, setUser] = useState(null);
  useEffect(() => {
    const remembered = typeof window !== 'undefined' && localStorage.getItem('rememberedUser');
    if (remembered && !user) {
      setUser(JSON.parse(remembered));
    }
    // eslint-disable-next-line
  }, []);
  console.log('[App] Rendered. Current user:', window && window.localStorage ? localStorage.getItem('rememberedUser') : null, 'State user:', user);
  const [mode, setMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('mode') || null;
    }
    return null;
  });
  const [family, setFamily] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState('');
  const [showSignup, setShowSignup] = useState(false);

  // Expose setUser and setMode globally for profile editing/debug
  if (typeof window !== 'undefined') {
    window.setUser = setUser;
    window.setMode = setMode;
  }

  // Prevent unwanted horizontal scroll on mobile
  useEffect(() => {
    document.body.classList.add('overflow-x-hidden');
    return () => document.body.classList.remove('overflow-x-hidden');
  }, []);



  // Fetch notifications for the logged-in user (only if real user)
  useEffect(() => {
    if (!user || !user.id || !isValidObjectId(user.id)) {
      // If demo user, skip notifications fetch
      setNotifications([]);
      return;
    }
    let isMounted = true;
    fetch(`/api/notifications?userId=${user.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        if (isMounted) setNotifications(data);
      })
      .catch(err => {
        if (isMounted) setNotifications([]); // Show empty notifications, don't break UI
        // Optionally, show a toast or message to user
        console.warn('Could not fetch notifications. Backend may be down or unreachable.');
      });
    return () => { isMounted = false; };
  }, [user]);

  // Fetch tasks from backend API
  useEffect(() => {
    fetch('/api/reminders')
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) {
          setTasks([]);
          return;
        }
        // Convert backend reminders to frontend task format if needed
        setTasks(data.map(rem => ({
          id: rem._id || rem.id,
          title: rem.text || rem.title,
          description: rem.description || '',
          assignedTo: rem.user || rem.assignedTo,
          status: rem.completed ? 'completed' : 'assigned',
          dueDate: rem.dueDate,
          // Add other fields as needed
        })));
      })
      .catch(err => console.error('Failed to fetch tasks:', err));
  }, []);

  // Simple routing for invite acceptance
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/invite/')) {
    // Hooks are always called above, so this is safe
    return <AcceptInvitePage onSignup={user => {
      setUser(user);
      setMode('family');
      localStorage.setItem('mode', 'family');
      // Optionally fetch family info here
    }} />;
  }


  // Demo: login sets user
  const handleLogin = async (userObj) => {
    // Ensure username and profilePic always exist
    const username = userObj.username || userObj.name || 'User';
    const profilePic = userObj.profilePic || (userObj.name ? userObj.name.charAt(0).toUpperCase() : 'U');
    const userToSave = { ...userObj, username, profilePic };
    setUser(userToSave);
    if (typeof window !== 'undefined') {
      localStorage.setItem('rememberedUser', JSON.stringify(userToSave));
    }
  setMode(null); // force onboarding after login
  localStorage.removeItem('mode');
    // Always set family state using user's familyId
    if (userToSave.familyId) {
      try {
        const res = await fetch(`/api/users?familyId=${userToSave.familyId}`);
        const members = await res.json();
        setFamily({ _id: userToSave.familyId, name: '', members, sharedLists: [] });
      } catch (err) {
        setFamily({ _id: userToSave.familyId, name: '', members: [], sharedLists: [] });
      }
    } else {
      setFamily(null);
    }
    setTasks([]);
    setNotes('');
  };

  // Signup handler
  const handleSignup = async (userObj) => {
    // Ensure username and profilePic always exist
    const username = userObj.username || userObj.name || 'User';
    const profilePic = userObj.profilePic || (userObj.name ? userObj.name.charAt(0).toUpperCase() : 'U');
    const userToSave = { ...userObj, username, profilePic };
    setUser(userToSave);
    setShowSignup(false);
    // Always set family state using user's familyId
    if (userToSave.familyId) {
      try {
        const res = await fetch(`/api/users?familyId=${userToSave.familyId}`);
        const members = await res.json();
        setFamily({ _id: userToSave.familyId, name: '', members, sharedLists: [] });
      } catch (err) {
        setFamily({ _id: userToSave.familyId, name: '', members: [], sharedLists: [] });
      }
    } else {
      setFamily(null);
    }
    setTasks([]);
    setNotes('');
    if (userObj.role === 'head' || userObj.role === 'member') {
      setMode('family');
      localStorage.setItem('mode', 'family');
    } else if (userObj.role === 'individual') {
      setMode('individual');
      localStorage.setItem('mode', 'individual');
    } else {
      setMode(null);
      localStorage.removeItem('mode');
    }
  };

  // Onboarding: choose mode
  const handleSelectMode = (selectedMode) => {
    setMode(selectedMode);
    // Optionally fetch family data here if needed
  };

  // Logout
  const handleLogout = () => {
    console.log('[App] handleLogout called');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('rememberedUser');
      sessionStorage.clear();
      document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    }
    setUser(null);
    setMode(null);
    setFamily(null);
    setNotifications([]);
    setTasks([]);
    setNotes('');
    // No reload: React will show login page when user is null
  };

  // Notification helpers
  const addNotification = (message) => {
    setNotifications(prev => [{ id: Date.now(), message, timestamp: new Date(), read: false }, ...prev]);
  };
  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Workflow: assign task
  const handleAssignTask = (taskData) => {
    // Send to backend
    fetch('/api/reminders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: taskData.title,
        dueDate: taskData.dueDate || new Date(),
        user: Number(taskData.assignTo),
        completed: false
      })
    })
      .then(res => res.json())
      .then(reminder => {
        setTasks(prev => [...prev, {
          id: reminder._id || reminder.id,
          title: reminder.text,
          description: '',
          assignedTo: reminder.user,
          status: reminder.completed ? 'completed' : 'assigned',
          dueDate: reminder.dueDate
        }]);
        // Notify assigned member
        const member = family?.members.find(m => m.id === Number(taskData.assignTo));
        if (member) addNotification(`Task "${taskData.title}" assigned to ${member.name}`);
      })
      .catch(err => console.error('Failed to assign task:', err));
  };

  // Add member (head only)
  const handleAddMember = ({ name, role }) => {
    const newId = family.members.length ? Math.max(...family.members.map(m => m.id)) + 1 : 1;
    const newMember = { id: newId, name, role, status: 'active', profilePic: name.charAt(0).toUpperCase() };
    setFamily(fam => ({ ...fam, members: [...fam.members, newMember] }));
    addNotification(`New member "${name}" added to the family.`);
  };

  // Remove member (head only)
  const handleRemoveMember = (memberId) => {
    setFamily(fam => ({ ...fam, members: fam.members.filter(m => m.id !== memberId) }));
    setTasks(tsks => tsks.filter(t => t.assignedTo !== memberId));
    addNotification(`A member was removed from the family.`);
  };

  // Workflow: member marks task as done
  const handleTaskStatusChange = (taskId, newStatus) => {
    if (newStatus === 'completed') {
      // Call backend to mark as completed and trigger notifications
      fetch(`/api/reminders/${taskId}/complete`, { method: 'POST' })
        .then(res => res.json())
        .then(updated => {
          setTasks(tasks => tasks.map(t => t.id === taskId ? { ...t, status: 'completed' } : t));
        })
        .catch(err => console.error('Failed to complete task:', err));
    } else {
      setTasks(tasks => tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    }
  };

  // Workflow: notes updated
  const handleSaveNote = (note) => {
    setNotes(note);
    addNotification('Your notes were updated.');
  };

  // Routing logic
  if (!user) {
    console.log('[App] Rendering login page because user is null');
    if (showSignup) {
      return <SignupPage onSignup={handleSignup} onSwitchToLogin={() => setShowSignup(false)} />;
    }
    return <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setShowSignup(true)} />;
  }
  if (!mode) {
    return <OnboardingPage onSelectMode={handleSelectMode} />;
  }
  // Broadcast announcement handler
  const handleBroadcast = ({ message, priority }) => {
    // Send notification to all family members
    if (!family) return;
    family.members.forEach(m => {
      setNotifications(prev => [
        { id: Date.now() + Math.random(), message: `[Announcement] ${message}`, timestamp: new Date(), read: false, priority, to: m.id },
        ...prev
      ]);
    });
  };

  if (mode === 'family') {
    if (user.role === 'head') {
      return (
        <HeadDashboardPage
          user={user}
          family={family}
          onLogout={handleLogout}
          notifications={notifications}
          onMarkAllRead={markAllNotificationsAsRead}
          onAddMember={handleAddMember}

          onBroadcast={handleBroadcast}
          onAssignTask={handleAssignTask}
          tasks={tasks}
        />
      );
    } else {
      return <FamilyHomePage
        user={user}
        family={family}
        onLogout={handleLogout}
        notifications={notifications}
        onMarkAllRead={markAllNotificationsAsRead}
        tasks={tasks}
        onTaskStatusChange={handleTaskStatusChange}
        notes={notes}
        onSaveNote={handleSaveNote}
      />;
    }
  }
  if (mode === 'individual') {
    return <AdvancedIndividualReminder user={user} onLogout={handleLogout} />;
  }
  return null;
}

export default App;

