import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function TeacherHome() {
  const navigate = useNavigate();

  const [teacherName, setTeacherName] = useState('');
  const[teacherId, setTeacherId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
   const handleLogout = () => {
    localStorage.clear(); // or remove specific items like removeItem('token')
    navigate('/');
  };

  const fetchTeacherInfo = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/teacher/profile', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setTeacherName(data.name);
      setTeacherId(data._id);
    } catch (err) {
      console.error(err);
      setError('Unable to load teacher info.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeacherInfo();
  }, []);

  const features = [
    { label: '📢 Announcements', path: '/announcements' },
    { label: '🎉 Events', path: '/events' },
    { label: '🏆 Achievements', path: '/achievements' },
    { label: '📦 My Batches', path: '/teacher/my-batches' },
    { label: '💬 Chat with Student', path: '/teacher/student-chat' },
    { label: '💬 Chat with Parent', path: '/teacher/parent-chat' },
    { label: '📚 Question Bank', path: '/teacher/question-bank' } 

  ];

  if (loading) return <p className="text-center p-8">Loading…</p>;
  if (error) return <p className="text-center text-red-600 p-8">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-4">
          👩‍🏫 Welcome, {teacherName}!
        </h1>
        <p className="text-center text-gray-500 mb-8">Campus Connect Teacher Dashboard</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ label, path }) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold p-6 rounded-lg shadow-lg transition-all text-left"
            >
              {label}
            </button>
          ))}
          <br/>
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
    </div>
  );
}
