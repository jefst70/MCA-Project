import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function AdminHome() {
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState('');

  useEffect(() => {
    const nameFromStorage = localStorage.getItem('name');
    if (nameFromStorage) setAdminName(nameFromStorage);

    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    // Protect route if not logged in or wrong role
    if (!token || role !== 'admin') {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear(); // or remove specific items like removeItem('token')
    navigate('/');
  };

  const sections = [
    { label: '➕ Add / Manage Batches', path: '/admin/batches' },
    { label: '🧑‍🎓 Approve / Reject Users', path: './Users' },
    //{ label: '📚 Assign Subjects to Teachers', path: '/admin/subject-assignment' },
    { label: '📸 Post Events (Photo + Description)', path: '/admin/events' },
    { label: '🏆 Post Achievements (Photo + Description)', path: '/admin/achievements' },
    { label: '📢 Manage Announcements', path: '/admin/announcements' },
 // { label: '💰 Fee Management', path: '/admin/fee-management' },
    //{ label: '📈 Promote Students by Semester', path: '/admin/promotions' },
  ];

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <div className="max-w-4xl mx-auto bg-white shadow rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2 text-center">🎓 Admin Dashboard - Campus Connect</h1>
        <h2 className="text-xl font-semibold text-center text-gray-600 mb-6">
          Welcome, {adminName}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {sections.map(({ label, path }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="w-full text-left bg-blue-600 text-white p-4 rounded-lg shadow hover:bg-blue-700 transition"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleLogout}
            className="text-red-600 hover:underline font-medium"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}
