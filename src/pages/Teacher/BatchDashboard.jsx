// src/pages/Teacher/BatchDashboard.jsx
import { useNavigate, useParams, Link } from 'react-router-dom';

export default function BatchDashboard() {
  const { batchId } = useParams();
  const navigate    = useNavigate();

  const tools = [
    { label: '📚 Study Materials', path: 'materials' },
    { label: '📝 Internal Marks',  path: 'marks' },
    { label: '✅ Review Assignments', path: 'assignments' },
    { label: '🎯 Placement Results', path: 'placement' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        <Link to="/teacher/home" className="text-sm text-blue-600">&larr; back to batches</Link>
        <h1 className="text-3xl font-bold mb-8 text-center">Batch tools</h1>

        <div className="grid gap-6 sm:grid-cols-2">
          {tools.map(t => (
            <button
              key={t.path}
              onClick={() => navigate(`/teacher/b/${batchId}/${t.path}`)}
              className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 text-left"
            >
              <h2 className="text-xl font-semibold">{t.label}</h2>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
