/* ------------------------------------------------------------------
   src/pages/Teacher/AssignmentsDashboard.jsx
------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AssignmentsDashboard() {
  /* ───────────────────────── State ───────────────────────── */
  const [slots, setSlots]           = useState([]);   // [{ _id, subject, title, isOpen, submissions: [] }]
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');

  /* ──────────────────────── Axios helper ─────────────────── */
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
  });
  api.interceptors.request.use(cfg => {
    const token = localStorage.getItem('token');
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
    return cfg;
  });

  /* ─────────────────────── Fetch on mount ────────────────── */
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/teacher/assignment-slots');
        setSlots(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load slots');
      } finally {
        setLoading(false);
      }
    })();
  }, []); // ← run once

  /* ─────────────────────── Helpers ───────────────────────── */
  const toggleSlot = async slotId => {
    try {
      await api.patch(`/teacher/assignment-slots/${slotId}/toggle`);
      setSlots(prev =>
        prev.map(s => (s._id === slotId ? { ...s, isOpen: !s.isOpen } : s))
      );
    } catch (e) {
      alert('Could not toggle slot');
    }
  };

  const handleDecision = async (slotId, submissionId, approved) => {
    const feedback = !approved
      ? prompt('Enter a note explaining the rejection:', '')
      : '';
    try {
      await api.patch(
        `/teacher/assignment-slots/${slotId}/submissions/${submissionId}`,
        { approved, feedback }
      );
      setSlots(prev =>
        prev.map(slot =>
          slot._id === slotId
            ? {
                ...slot,
                submissions: slot.submissions.map(sub =>
                  sub._id === submissionId ? { ...sub, approved, feedback } : sub
                ),
              }
            : slot
        )
      );
    } catch (err) {
      alert('Could not update submission');
    }
  };

  /* ─────────────────────── UI ─────────────────────────────── */
  if (loading) return <p className="p-6">Loading…</p>;
  if (error)   return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">📂 Assignment Dashboard</h1>

      {slots.length === 0 && (
        <p className="text-center text-gray-500">No slots created yet.</p>
      )}

      {slots.map(slot => (
        <div
          key={slot._id}
          className="border rounded-lg shadow p-4 space-y-4 bg-white"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-semibold">{slot.title}</h2>
              <p className="text-sm text-gray-600">{slot.subject}</p>
            </div>
            <button
              onClick={() => toggleSlot(slot._id)}
              className={`px-3 py-1 rounded ${
                slot.isOpen ? 'bg-red-600' : 'bg-green-600'
              } text-white`}
            >
              {slot.isOpen ? 'Close Slot' : 'Open Slot'}
            </button>
          </div>

          {/* Submissions table */}
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-1">Student</th>
                <th>File</th>
                <th>Status</th>
                <th>Feedback</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {slot.submissions.map(sub => (
                <tr key={sub._id} className="border-b last:border-0">
                  <td className="py-1">{sub.student.name}</td>
                  <td>
                    <a
                      href={`http://localhost:5000/${sub.filePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      download
                    </a>
                  </td>
                  <td>
                    {sub.approved === null
                      ? 'Pending'
                      : sub.approved
                      ? '✅ Approved'
                      : '❌ Rejected'}
                  </td>
                  <td>{sub.feedback || '—'}</td>
                  <td className="space-x-2">
                    {sub.approved === null && (
                      <>
                        <button
                          onClick={() =>
                            handleDecision(slot._id, sub._id, true)
                          }
                          className="px-2 py-0.5 bg-green-500 text-white rounded"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            handleDecision(slot._id, sub._id, false)
                          }
                          className="px-2 py-0.5 bg-red-500 text-white rounded"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {slot.submissions.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-2 text-gray-500">
                    No submissions yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
