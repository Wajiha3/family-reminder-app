import React, { useState, useEffect } from 'react';

export default function AcceptInvitePage({ onSignup }) {
  const [status, setStatus] = useState('loading');
  const [submitting, setSubmitting] = useState(false);
  const [invite, setInvite] = useState(null);
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');

  // Get token from URL
  useEffect(() => {
    const token = window.location.pathname.split('/invite/')[1];
    if (!token) {
      setStatus('error');
      setError('Invalid invite link.');
      return;
    }
    window.inviteToken = token;
    fetch(`/api/invite/details/${token}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setStatus('error');
          setError(data.error);
        } else if (data.accepted) {
          setStatus('error');
          setError('This invite has already been used. Please request a new invite.');
        } else {
          setInvite(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        setStatus('error');
        setError('Failed to load invite details.');
      });
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    if (!password) {
      setError('Password required.');
      setSubmitting(false);
      return;
    }
    if (!invite) {
      setError('Invite details missing.');
      setSubmitting(false);
      return;
    }
    try {
      const token = window.inviteToken;
      console.log('[DEBUG] Sending to /api/invite/complete:', { token, password });
      const res = await fetch('/api/invite/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password })
      });
      let data;
      try {
        data = await res.json();
      } catch (jsonErr) {
        setError('Server returned invalid JSON.');
        return;
      }
      console.log('[DEBUG] Response from /api/invite/complete:', data);
      if (!res.ok || data.error) throw new Error(data.error || 'Could not complete invite.');
      if (data.user && data.token) {
        localStorage.setItem('rememberedUser', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
      }
      if (onSignup) onSignup(data.user);
    } catch (err) {
      setError('Join failed: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') return <div className="p-8 text-center">Loading invite...</div>;
  if (status === 'error') return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200 p-2 sm:p-4">
      <form onSubmit={handleSignup} className="bg-white rounded-2xl shadow-xl p-4 sm:p-8 max-w-md w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6">Accept Family Invite</h1>
        <div className="mb-4 text-gray-700">You are invited as <b>{invite.role}</b> to join family <b>{invite.familyId}</b> with email <b>{invite.email}</b>.<br/>Please set your password to join.</div>
        <input
          type="password"
          placeholder="Set your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
          autoFocus
        />
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200" disabled={submitting}>{submitting ? 'Joining...' : 'Join Family'}</button>
      </form>
    </div>
  );
}

