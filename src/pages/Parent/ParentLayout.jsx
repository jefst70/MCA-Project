import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  FaSignOutAlt,
  FaUserCircle,
  FaWallet,
  FaChartLine,
  FaBullhorn,
  FaCalendarAlt,
  FaComments,
  FaTrophy
} from 'react-icons/fa';
import axios from 'axios';

export default function ParentLayout() {
  const [parent, setParent] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchParent = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/parent/dashboard', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setParent(res.data);
        localStorage.setItem('studentId', res.data.childId);
        localStorage.setItem('batch', res.data.batchId);
        localStorage.setItem('semester', res.data.semester);

        if (location.pathname === '/parent/home') {
          navigate('/parent/home/analytics');
        }
      } catch (err) {
        console.error(err);
        navigate('/login');
      }
    };

    fetchParent();
  }, [navigate, location.pathname]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const navLinks = [
    { label: 'Fee Payment', path: '/parent/home/fees', icon: <FaWallet /> },
    { label: 'Progress & Analytics', path: '/parent/home/analytics', icon: <FaChartLine /> },
    { label: 'Announcements', path: '/parent/home/announcements', icon: <FaBullhorn /> },
    { label: 'Events', path: '/parent/home/events', icon: <FaCalendarAlt /> },
    { label: 'Achievements', path: '/parent/home/achievements', icon: <FaTrophy /> },
    { label: 'Chat with Teacher', path: '/parent/home/chat', icon: <FaComments /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-indigo-50 to-green-50">
      {/* Sidebar */}
      <aside className="w-72 bg-indigo-800 text-white flex flex-col p-6 shadow-xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold">🎓 Parent Panel</h2>
        </div>

        <nav className="space-y-2 flex-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm font-medium transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="flex justify-between items-center bg-white/80 backdrop-blur border-b shadow-sm px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-indigo-700">
              Welcome, {parent?.parentName || 'Parent'}
            </h1>
            <p className="text-sm text-gray-600">👧 Child: {parent?.childName}</p>
          </div>
          {parent?.profilePicture ? (
            <img
              src={parent.profilePicture}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border border-gray-300"
            />
          ) : (
            <FaUserCircle className="text-3xl text-gray-400" />
          )}
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-white/70 backdrop-blur rounded-t-lg shadow-inner">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
