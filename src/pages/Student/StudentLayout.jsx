import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FaSignOutAlt,
  FaUserCircle,
  FaBook,
  FaBullhorn,
  FaCalendarAlt,
  FaUpload,
  FaComments,
  FaRobot,
  FaChartBar,
  FaTrophy,
} from 'react-icons/fa';
import axios from 'axios';

export default function StudentLayout() {
  const [student, setStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    fetch('http://localhost:5000/api/student/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setStudent(data);
        localStorage.setItem('studentId', data._id);
        localStorage.setItem('batch', data.batch);
        localStorage.setItem('semester', data.semester);
      })
      .catch(() => navigate('/login'));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const updatePassword = async () => {
    if (passwordData.newPass !== passwordData.confirm) return alert('Passwords do not match');
    try {
      const res = await axios.post(
        'http://localhost:5000/api/student/update-password',
        {
          currentPassword: passwordData.current,
          newPassword: passwordData.newPass,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      alert(res.data.message || 'Password updated!');
      setShowModal(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating password');
    }
  };

  const navLinks = [
  { label: 'Dashboard', path: '/student/home', icon: <FaChartBar /> }, // 👈 for MarksReport
  { label: 'Study Materials', path: '/student/materials', icon: <FaBook /> },
  { label: 'Upload Assignment', path: '/student/upload-assignment', icon: <FaUpload /> },
  { label: 'Chat with Teacher', path: '/student/teacher-chat', icon: <FaComments /> },
  { label: 'AI Assistant', path: '/student/ai-chat', icon: <FaRobot /> },
  { label: 'Achievements', path: '/student/achievements', icon: <FaTrophy /> },
  { label: 'Announcements', path: '/student/announcements', icon: <FaBullhorn /> },
  { label: 'Events', path: '/student/events', icon: <FaCalendarAlt /> },
];


  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-900 to-purple-900 text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-transparent p-6 flex flex-col border-r border-indigo-800">
        <h2 className="text-2xl font-extrabold text-center mb-10 tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300 drop-shadow-lg">
          🎓 Campus Connect
        </h2>
        <nav className="flex flex-col gap-2">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-700 text-white shadow-inner ring-2 ring-indigo-400'
                    : 'hover:bg-indigo-800 text-white/80'
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              <span className="text-sm font-medium">{link.label}</span>
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium shadow-lg transition"
        >
          <FaSignOutAlt className="text-lg" />
          Logout
        </button>
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        <header className="relative z-40 flex items-center justify-between h-20 px-8 bg-gradient-to-r from-indigo-800 to-purple-800 border-b border-indigo-700 shadow-md">
          <div>
            <h1 className="text-xl font-semibold">Welcome, {student?.name || 'Student'}</h1>
            <p className="text-sm text-purple-200 mt-1">🎓 Semester: {student?.semester}</p>
          </div>
          <div
            onClick={() => setShowModal(true)}
            className="relative z-50 cursor-pointer hover:scale-105 transition-transform"
          >
            {student?.profilePicture ? (
              <img
                src={`http://localhost:5000/${student.profilePicture.replace(/\\/g, '/')}`}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xl font-semibold">
                {student?.name?.charAt(0).toUpperCase() || 'S'}
              </div>
            )}
          </div>
        </header>

        {/* Scrollable area */}
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Password modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-[#1a1a2e] p-6 rounded-lg w-full max-w-md text-white shadow-xl z-60">
            <h2 className="text-xl font-semibold mb-4">Update Password</h2>
            <input
              type="password"
              placeholder="Current Password"
              className="w-full mb-3 p-2 bg-gray-800 rounded border border-gray-600"
              value={passwordData.current}
              onChange={e => setPasswordData({ ...passwordData, current: e.target.value })}
            />
            <input
              type="password"
              placeholder="New Password"
              className="w-full mb-3 p-2 bg-gray-800 rounded border border-gray-600"
              value={passwordData.newPass}
              onChange={e => setPasswordData({ ...passwordData, newPass: e.target.value })}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full mb-4 p-2 bg-gray-800 rounded border border-gray-600"
              value={passwordData.confirm}
              onChange={e => setPasswordData({ ...passwordData, confirm: e.target.value })}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-500 px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={updatePassword}
                className="bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
