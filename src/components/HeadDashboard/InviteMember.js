import React, { useState } from 'react';
// If you want to clear localStorage, do it in a useEffect or outside the import block
// localStorage.clear();

export default function InviteMember({ familyId, onInvite }) {
  console.log('[InviteMember Debug] familyId prop:', familyId);
  const [email, setEmail] = useState('');

  // Show a warning if familyId is missing
  const showFamilyIdWarning = !familyId;
  const [role, setRole] = useState('member');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInvite = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const body = { email, familyId, role, name };
      const res = await fetch('/api/invite/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (data.token) {
        let msg = 'Invite sent! Share this link: ' + window.location.origin + '/invite/' + data.token;
        if (data.error) {
          msg += '\n(Email sending failed: ' + data.error + ')';
        }
        setMessage(msg);
        setEmail('');
        setRole('member');
        setName('');
        if (onInvite) onInvite();
      } else {
        throw new Error(data.error || 'Failed to send invite');
      }
    } catch (err) {
      setMessage(err.message);
    }
    setLoading(false);
  };

  return (
    <>
      {showFamilyIdWarning && (
        <div className="text-red-600 font-semibold mb-2">Warning: No family selected. Invites will not work until a family is loaded.</div>
      )}
      <form onSubmit={handleInvite} className="bg-white border rounded p-4 flex flex-col gap-2 max-w-xl w-full shadow">
      <div className="flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Member name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border rounded px-2 py-1 flex-1 min-w-[120px]"
          required
        />
        <input
          type="email"
          placeholder="Email to invite"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border rounded px-2 py-1 flex-1 min-w-[180px]"
          required
        />
        <select value={role} onChange={e => setRole(e.target.value)} className="border rounded px-2 py-1 flex-1 min-w-[120px]">
          <option value="member">Member</option>
          <option value="head">Head</option>
          <option value="individual">Individual</option>
        </select>
        <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded min-w-[90px]" disabled={loading}>{loading ? 'Sending...' : 'Invite'}</button>
      </div>
      {message && (
        <div
          className="text-sm text-blue-700 mt-1 break-words whitespace-pre-line p-2 bg-blue-50 rounded"
          style={{ wordBreak: 'break-all' }}
        >
          {message}
          <br />Invite link is also sent by email.
        </div>
      )}
      </form>
    </>
  );
}
