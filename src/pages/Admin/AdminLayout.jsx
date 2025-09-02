import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FiUser, FiLogOut } from 'react-icons/fi';

const adminSections = [
  { label: 'Add / Manage Batches', path: '/admin/home/batches' },
  { label: 'Approve / Reject Users', path: '/admin/home/users' },
  { label: 'Post Events', path: '/admin/home/events' },
  { label: 'Manage Announcements', path: '/admin/home/announcements' },
  { label: 'Manage  Achievements', path: '/admin/home/achievements' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminName, setAdminName] = useState('');

  useEffect(() => {
    const nameFromStorage = localStorage.getItem('name');
    if (nameFromStorage) setAdminName(nameFromStorage);

    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (!token || role !== 'admin') navigate('/login');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-6 flex-shrink-0">
        <h2 className="text-2xl font-bold text-indigo-700 mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          {adminSections.map(({ label, path }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`block text-left w-full px-4 py-2 rounded-lg transition-all hover:bg-indigo-100 ${
                location.pathname === path ? 'bg-indigo-200 font-semibold' : ''
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right Panel: Topbar + Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="bg-white shadow p-4 flex justify-between items-center flex-shrink-0">
          <h1 className="text-xl font-semibold text-indigo-700">Campus Connect - Admin</h1>
          <div className="flex items-center gap-4 text-gray-600">
            <FiUser size={20} />
            <span>{adminName}</span>
            <button onClick={handleLogout} className="text-red-600 hover:text-red-800">
              <FiLogOut size={20} />
            </button>
          </div>
        </div>

        {/* Main Content Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
