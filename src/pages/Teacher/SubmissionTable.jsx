import { useEffect, useState } from 'react';
import axios from '../../utils/axios';

export default function SubmissionTable({ slot, onClose }) {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await axios.get(`/api/teacher/slots/${slot._id}/submissions`);
      setSubs(data);
    })();
  }, [slot]);

  const review = async (id, status, note='') => {
    const { data } = await axios.patch(`/api/teacher/submissions/${id}`, { status, note });
    setSubs(subs.map(s => s._id === id ? data : s));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 w-[600px] max-h-[80vh] overflow-auto rounded">
        <h2 className="text-xl font-semibold mb-4">{slot.title} – Submissions</h2>
        <table className="w-full border">
          <thead><tr><th>Student</th><th>File</th><th>Status</th><th>Note</th><th></th></tr></thead>
          <tbody>
            {subs.map(s => (
              <tr key={s._id} className="border-t">
                <td>{s.student.name}</td>
                <td><a href={`/${s.fileUrl}`} target="_blank" rel="noreferrer">view</a></td>
                <td>{s.status}</td>
                <td>{s.note || '-'}</td>
                <td className="flex gap-1">
                  <button className="px-2 bg-green-600 text-white text-sm"
                          onClick={() => review(s._id,'approved')}>✓</button>
                  <button className="px-2 bg-red-600 text-white text-sm"
                          onClick={() => {
                            const note = prompt('Rejection note?');
                            review(s._id,'rejected', note || '');
                          }}>✗</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={onClose} className="mt-4 px-4 py-1 bg-gray-700 text-white">Close</button>
      </div>
    </div>
  );
}
