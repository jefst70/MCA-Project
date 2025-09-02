import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ParentHome() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [parentData, setParentData] = useState(null);
  const [childDetails, setChildDetails] = useState({ studentId: '', batch: '', semester: '' });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchParentData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No token found. Please login again.');
          setLoading(false);
          return;
        }

        const res = await axios.get('http://localhost:5000/api/parent/dashboard', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setParentData(res.data);
        setChildDetails({
          studentId: res.data.childId,
          batch: res.data.batchId,
          semester: res.data.semester,
        });
        setLoading(false);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
        setError(err.response?.data?.message || 'Failed to load dashboard.');
        setLoading(false);
      }
    };

    fetchParentData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const features = [
    { label: '💰 Fee Payment', path: '/parent/fees', passDetails: true },
    { label: '📈 Progress & Analytics', path: '/student/analytics', passDetails: true },
    { label: '📢 Announcements', path: '/announcements' },
    { label: '🎉 Events', path: '/events' },
    { label: '💬 Chat with Teacher', path: '/parent/chat' },
  ];

  if (loading) return <div className="text-white text-xl text-center mt-10">Loading dashboard...</div>;
  if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-[-1]">
        <source src="/assets/Parent.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>

      {/* Page Content */}
      <div className="relative z-10 flex flex-col min-h-screen justify-between px-6 py-8">
        
        {/* Top Navigation Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {features.map(({ label, path, passDetails }) => (
            <button
              key={label}
              onClick={() => {
                if (passDetails) {
                  navigate(path, {
                    state: {
                      studentId: childDetails.studentId,
                      batch: childDetails.batch,
                      semester: childDetails.semester,
                    },
                  });
                } else {
                  navigate(path);
                }
              }}
              className="text-white border border-white px-4 py-2 rounded hover:bg-white hover:text-black transition"
            >
              {label}
            </button>
          ))}
          <button
            onClick={handleLogout}
            className="text-white border border-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Welcome Text (Plain) */}
        <div className="text-center mt-10">
          <h1 className="text-3xl font-bold mb-2">Welcome, {parentData.parentName}</h1>
          <p className="text-xl">👧 Child: {parentData.childName}</p>
        </div>

        {/* Footer */}
        <footer className="text-center mt-20 text-sm text-white/80">
          &copy; {new Date().getFullYear()} Campus Connect. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
