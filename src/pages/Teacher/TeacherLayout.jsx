import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FaSignOutAlt,
  FaUserCircle,
  FaChalkboardTeacher,
  FaInbox,
  FaComments,
  FaUserFriends,
  FaFileAlt,
  FaBullhorn,
  FaCalendarAlt,
  FaTrophy
} from 'react-icons/fa';
import axios from 'axios';

export default function TeacherLayout() {
  const [teacher, setTeacher] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/teacher/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTeacher(res.data);
      } catch (err) {
        console.error(err);
        navigate('/login');
      }
    };

    fetchTeacher();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const navLinks = [
    
    { label: 'My Batches', path: '/teacher/my-batches', icon: <FaInbox /> },
    { label: 'Question Bank', path: '/teacher/question-bank', icon: <FaFileAlt /> },
    { label: 'Chat with Student', path: '/teacher/student-chat', icon: <FaComments /> },
    { label: 'Chat with Parent', path: '/teacher/parent-chat', icon: <FaUserFriends /> },
    { label: 'Announcements', path: '/teacher/announcements', icon: <FaBullhorn /> },
    { label: 'Events', path: '/teacher/events', icon: <FaCalendarAlt /> },
    { label: 'Achievements', path: '/teacher/achievements', icon: <FaTrophy /> },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-purple-800 text-white flex flex-col p-4 space-y-4 fixed h-full">
        <h2 className="text-2xl font-bold text-center mb-6">Teacher Panel</h2>
        <nav className="space-y-1">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded hover:bg-purple-700 transition ${
                  isActive ? 'bg-purple-700' : ''
                }`
              }
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-2 text-sm bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen p-6 overflow-y-auto">
        {/* Topbar */}
        <div className="flex justify-between items-center bg-white shadow p-4 rounded mb-6">
          <div>
            <h1 className="text-xl font-semibold text-purple-800">
              Welcome, {teacher?.name || 'Teacher'}
            </h1>
          </div>
          <div>
            {teacher?.profilePicture ? (
              <img
                src={teacher.profilePicture}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <FaUserCircle className="text-3xl text-gray-400" />
            )}
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
}
