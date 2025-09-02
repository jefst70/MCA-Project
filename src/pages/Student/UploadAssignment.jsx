import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function UploadAssignment() {
  const location = useLocation();
  const navigate = useNavigate();

  const studentId = location.state?.studentId || localStorage.getItem('studentId');
  const batch = location.state?.batch || localStorage.getItem('batch');
  const semester = location.state?.semester || localStorage.getItem('semester');

  const [assignments, setAssignments] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!studentId || !batch || !semester) {
      setMsg("Invalid access — student info missing.");
      setTimeout(() => navigate('/student/home'), 2000);
      return;
    }

    axios
      .post('http://localhost:5000/api/student/assignments/open', {
        studentId,
        batch,
        semester
      })
      .then(res => setAssignments(res.data))
      .catch(() => setMsg('Error loading assignments'));
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg('');

    const selectedAssignment = assignments.find(a => a._id === selectedId);
    if (!selectedAssignment) return setMsg('❌ Invalid assignment selected');
    if (selectedAssignment.alreadySubmitted)
      return setMsg('✅ You have already submitted this assignment');
    if (new Date(selectedAssignment.endDate) < new Date())
      return setMsg('⏳ Deadline has passed. Submission not allowed');
    if (!selectedId || !file) return setMsg('⚠️ Select assignment and upload file');

    const form = new FormData();
    form.append('assignmentId', selectedId);
    form.append('studentId', studentId);
    form.append('file', file);

    setLoading(true);
    try {
      const res = await axios.post(
        'http://localhost:5000/api/student/assignments/submit',
        form,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      setMsg(res.data.message);
      const result = await axios.post('http://localhost:5000/api/student/assignments/open', {
        studentId,
        batch,
        semester
      });
      setAssignments(result.data);
    } catch (err) {
      setMsg(err.response?.data?.message || '❌ Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-white">
      <h2 className="text-3xl font-extrabold mb-6 text-indigo-200 tracking-wide animate-fade-in-left">
        📤 Upload Assignment
      </h2>

      {msg && (
        <div className="mb-6 p-3 bg-indigo-700/40 rounded shadow text-sm text-indigo-100 animate-fade-in">
          {msg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white/5 backdrop-blur-md p-6 rounded-lg shadow-md space-y-6 animate-fade-in"
      >
        <div>
          <label className="block mb-2 text-sm font-medium text-indigo-200">
            📚 Select Assignment
          </label>
          <select
            value={selectedId}
            onChange={e => setSelectedId(e.target.value)}
            className="w-full p-2 rounded bg-indigo-950 text-white border border-indigo-600 shadow focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-200"
          >
            <option value="">-- Choose --</option>
            {assignments.map(a => (
              <option
                key={a._id}
                value={a._id}
                disabled={a.alreadySubmitted || new Date(a.endDate) < new Date()}
              >
                {a.subjectName} | {a.title}
                {a.alreadySubmitted ? ' ✅ Submitted' : ''}
                {new Date(a.endDate) < new Date() ? ' ⏳ Closed' : ''}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-indigo-200">
            📎 Upload File
          </label>
          <input
            type="file"
            className="w-full p-2 rounded bg-indigo-950 text-white border border-indigo-600 shadow focus:outline-none"
            onChange={e => setFile(e.target.files[0])}
            required
          />
        </div>

<button
  type="submit"
  disabled={loading}
  className={`w-full py-2.5 rounded-lg font-semibold text-indigo-900 text-sm transition-all duration-200
    ${loading
      ? 'bg-indigo-100 cursor-not-allowed'
      : 'bg-gradient-to-br from-white via-indigo-100 to-indigo-200 hover:from-white hover:to-indigo-300 active:scale-95 shadow-lg'}
  `}
>
  {loading ? 'Submitting...' : '🚀 Submit Assignment'}
</button>


      </form>

      <div className="mt-10 space-y-4 animate-fade-in-slow">
        <h3 className="text-lg font-semibold text-indigo-200 mb-2">📄 Available Assignments</h3>
        {assignments.map(a => (
          <div
            key={a._id}
            className="bg-white/5 border border-indigo-700 p-4 rounded-lg shadow-sm backdrop-blur-md"
          >
            <p className="text-sm">
              <strong className="text-indigo-300">Subject:</strong> {a.subjectName}
            </p>
            <p className="text-sm">
              <strong className="text-indigo-300">Title:</strong> {a.title}
            </p>
            <p className="text-sm">
              <strong className="text-indigo-300">Deadline:</strong>{' '}
              {new Date(a.endDate).toLocaleDateString()}
            </p>
            {a.fileUrl ? (
              <a
                href={`http://localhost:5000/api/student/assignments/download/${a.fileUrl.split('/').pop()}`}
                className="text-blue-400 hover:underline text-sm"
                target="_blank"
              >
                📥 Download Question
              </a>
            ) : (
              <p className="text-red-400 text-sm">❌ No file available</p>
            )}
            {a.alreadySubmitted && (
              <p className="text-green-400 mt-1 text-sm">✅ Already submitted</p>
            )}
            {a.feedback && (
              <p className="text-yellow-400 mt-1 text-sm">💬 Feedback: {a.feedback}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
