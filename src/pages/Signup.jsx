import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Signup() {
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    selectedStudent: '',
    batch: '',
    isPlacementOfficer: false,
  });

  const [students, setStudents] = useState([]);
  const [latestBatch, setLatestBatch] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLatestBatch = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/batches/latest');
        if (res.data) {
          setLatestBatch(res.data);
          if (role === 'student') {
            setFormData((prev) => ({ ...prev, batch: res.data._id }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch latest batch:', err);
      }
    };
    fetchLatestBatch();
  }, []);

  useEffect(() => {
    const fetchApprovedStudents = async () => {
      if (role === 'parent' && latestBatch?._id) {
        try {
          const res = await axios.get('http://localhost:5000/api/auth/students/approved');
          setStudents(res.data);
        } catch (err) {
          console.error('Failed to fetch approved students:', err);
        }
      }
    };
    fetchApprovedStudents();
  }, [role, latestBatch]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      const endpoint = `http://localhost:5000/api/auth/signup/${role}`;
      const res = await axios.post(endpoint, payload);

      if (res.status === 201) {
        alert('Signup successful!');
        navigate('/login');
      }
    } catch (err) {
      console.error(err);
      alert('Signup failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex items-center justify-center px-4">
      <Navbar />
      <div className="relative max-w-md w-full rounded-2xl p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-glow-border bg-[length:400%_400%]">

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Signup</h2>

        {/* Role Selector */}
        <div className="flex justify-center gap-4 mb-6 ">
          {['student', 'parent', 'teacher'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setFormData({
                  name: '',
                  email: '',
                  password: '',
                  selectedStudent: '',
                  batch: r === 'student' && latestBatch ? latestBatch._id : '',
                  isPlacementOfficer: false,
                });
              }}
              className={`px-4 py-2 rounded-full border text-sm font-semibold transition ${
                role === r
                  ? 'bg-gray-900 text-white shadow'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
              }`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
            required
          />

          {role === 'student' && latestBatch && (
            <div>
              <label className="text-sm font-medium block mb-1">Batch</label>
              <input
                type="text"
                value={latestBatch.name}
                disabled
                className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-300"
              />
            </div>
          )}

          {role === 'parent' && (
            <>
              <div>
                <label className="text-sm font-medium block mb-1">Batch</label>
                <input
                  type="text"
                  value={latestBatch?.name || ''}
                  disabled
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-300"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Select Approved Student</label>
                <select
                  name="selectedStudent"
                  value={formData.selectedStudent}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
                  <option value="">-- Select Student --</option>
                  {students.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {role === 'teacher' && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="isPlacementOfficer"
                checked={formData.isPlacementOfficer}
                onChange={handleChange}
              />
              <label className="text-sm">Assign as Placement Officer</label>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition font-semibold"
          >
            Signup
          </button>
        </form>

        <p className="text-center text-sm mt-5">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-gray-800 cursor-pointer underline hover:text-gray-900"
          >
            Login
          </span>
        </p>
      </div>
    </div>
    </div>
  );
}
