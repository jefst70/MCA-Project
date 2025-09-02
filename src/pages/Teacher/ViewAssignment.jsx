import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function ViewAssignments() {
  const { batchId, semester, subjectId } = useParams();
  const [data, setData] = useState([]); // [{ assignment, submissions: [...] }]
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const fetchData = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/teacher/view-assignments/${batchId}/${semester}/${subjectId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      // format: [{ assignment: {...}, submissions: [...] }]
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to load assignments:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [batchId, semester, subjectId]);

  const handleAction = async (submissionId, action, feedback = '') => {
    await axios.put(
      `http://localhost:5000/api/teacher/submissions/${submissionId}/${action}`,
      { feedback },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
    fetchData();
  };

  if (loading) return <p>Loading assignments...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Assignments & Submissions</h2>
      {data.map(({ assignment, submissions }) => {
        const filtered = submissions
          .filter(s => statusFilter === 'All' || s.status === statusFilter)
          .filter(s =>
            s.studentName.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .sort((a, b) => a.studentName.localeCompare(b.studentName));

        const pageCount = Math.ceil(filtered.length / ITEMS_PER_PAGE);
        const pageItems = filtered.slice(
          (currentPage - 1) * ITEMS_PER_PAGE,
          currentPage * ITEMS_PER_PAGE
        );

        return (
          <div key={assignment._id} className="mb-10 bg-white shadow p-4 rounded">
            <h3 className="text-xl font-semibold mb-2">{assignment.title}</h3>
            <p className="mb-2">{assignment.description}</p>
            <a
              href={assignment.fileUrl}
              target="_blank"
              className="text-blue-600 underline mb-4 inline-block"
            >
              View Question
            </a>

            <div className="mb-4 flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="Search student..."
                value={searchTerm}
                onChange={e => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="border p-2 rounded"
              />
              <select
                value={statusFilter}
                onChange={e => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="border p-2 rounded"
              >
                {['All', 'Pending', 'Approved', 'Rejected'].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <table className="w-full table-auto border">
              <thead className="bg-gray-100">
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Submitted At</th>
                  <th>Status</th>
                  <th>File</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((s, idx) => (
                  <tr key={s._id} className="text-center">
                    <td className="p-2 border">{(currentPage - 1) * ITEMS_PER_PAGE + idx + 1}</td>
                    <td className="p-2 border">{s.studentName}</td>
                    <td className="p-2 border">{new Date(s.submittedAt).toLocaleString()}</td>
                    <td className="p-2 border">{s.status}</td>
                   <td className="p-2 border">
  <a
    href={`http://localhost:5000${s.fileUrl}`}  // absolute URL
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 underline hover:text-blue-800"
  >
    View Submission
  </a>
</td>


                    <td className="p-2 border space-x-2">
                      {s.status === 'Pending' && (
                        <>
                          <button
                            className="px-2 py-1 bg-green-600 text-white rounded"
                            onClick={() => handleAction(s._id, 'approve')}
                          >
                            Approve
                          </button>
                          <button
                            className="px-2 py-1 bg-red-600 text-white rounded"
                            onClick={() => {
                              const reason = prompt('Reason for rejection:');
                              if (reason) handleAction(s._id, 'reject', reason);
                            }}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {s.status !== 'Pending' && (
                        <span>{s.status} {s.feedback ? `(${s.feedback})` : ''}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 flex items-center gap-2">
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 border rounded ${
                    currentPage === i + 1 ? 'bg-blue-500 text-white' : ''
                  }`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
