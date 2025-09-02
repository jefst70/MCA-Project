import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import loginImage from '../assets/login-img.png';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    selectedStudent: '',
    batch: '',
  });
  const [errors, setErrors] = useState({});
  const [students, setStudents] = useState([]);
  const [latestBatch, setLatestBatch] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const roleText = {
    student: 'Access notes, updates, and placement info in one place.',
    parent: "Stay informed about your child's progress and fees.",
    teacher: 'Manage students, classes, and share learning material.',
    admin: 'Monitor users, approve requests, and maintain the portal.',
  };

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  useEffect(() => {
    const fetchBatch = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/batches/latest');
        setLatestBatch(res.data);
        if (role === 'student') {
          setFormData((prev) => ({ ...prev, batch: res.data._id }));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchBatch();
  }, []);

  useEffect(() => {
    const fetchStudents = async () => {
      if (role === 'parent' && latestBatch?._id) {
        try {
          const res = await axios.get('http://localhost:5000/api/auth/students/approved');
          setStudents(res.data);
        } catch (err) {
          console.error(err);
        }
      }
    };
    fetchStudents();
  }, [role, latestBatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!isLogin && !formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (!isLogin && formData.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin && role === 'parent' && !formData.selectedStudent) {
      newErrors.selectedStudent = 'Please select a student';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: formData.email,
        password: formData.password,
        role,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('name', res.data.name);
      navigate(`/${role}/home`);
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const formPayload = new FormData();
      for (let key in formData) {
        if (formData[key]) formPayload.append(key, formData[key]);
      }
      const endpoint = `http://localhost:5000/api/auth/signup/${role}`;
      const res = await axios.post(endpoint, formPayload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.status === 201) {
        alert('Signup successful waiting for admin approval !');
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      alert('Signup failed');
    }
  };

  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-purple-400 to-indigo-500 min-h-screen px-4 flex justify-center items-start pt-[100px] pb-[100px]">
        <div
          className={`max-w-5xl w-full bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 transition-all duration-700 transform ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-40 opacity-0'
          }`}
        >
          {/* Left Panel */}
          <div className="flex flex-col justify-center items-center bg-gradient-to-br from-purple-300 to-indigo-400 text-white p-10">
            <div className="bg-white rounded-full w-56 h-56 overflow-hidden mb-6 shadow-lg flex items-center justify-center">
              <img src={loginImage} alt="Login Illustration" className="w-full h-full object-cover" />
            </div>
            <p className="text-center text-sm px-4 text-white/90">{roleText[role]}</p>
          </div>

          {/* Right Form Panel */}
          <div className="p-10">
            <div className="w-full mb-4 text-center">
              <h2 className="text-white bg-gradient-to-r from-indigo-600 to-purple-600 text-xl font-semibold py-2 px-6 rounded-full inline-block shadow">
                Welcome to Campus Connect!
              </h2>
            </div>

            <div className="flex justify-center mb-6 gap-6 text-lg font-semibold">
              <button
                onClick={() => setIsLogin(true)}
                className={`${
                  isLogin ? 'text-indigo-700 border-b-2 border-indigo-700' : 'text-gray-400'
                } transition`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`${
                  !isLogin ? 'text-indigo-700 border-b-2 border-indigo-700' : 'text-gray-400'
                } transition`}
              >
                Sign Up
              </button>
            </div>

            <div className="flex gap-2 justify-center mb-4">
              {['student', 'parent', 'teacher', ...(isLogin ? ['admin'] : [])].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setRole(r);
                    if (r === 'student' && latestBatch) {
                      setFormData((prev) => ({ ...prev, batch: latestBatch._id }));
                    }
                  }}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    role === r
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

            <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <FaUser /> Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-md bg-blue-50 ring-1 ring-blue-300 focus:ring-2 ${
                      errors.name ? 'border-red-500' : ''
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <FaEnvelope /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-md bg-blue-50 ring-1 ring-blue-300 focus:ring-2 ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter your email"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <FaLock /> Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-md bg-blue-50 ring-1 ring-blue-300 focus:ring-2 ${
                    errors.password ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter your password"
                />
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              </div>

              {!isLogin && role === 'student' && latestBatch && (
                <input
                  type="text"
                  value={latestBatch.name}
                  disabled
                  className="w-full px-4 py-2 border bg-gray-100 rounded-md"
                />
              )}

              {!isLogin && role === 'parent' && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Select Student</label>
                  <select
                    name="selectedStudent"
                    value={formData.selectedStudent}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-md bg-blue-50 ring-1 ring-blue-300 focus:ring-2 ${
                      errors.selectedStudent ? 'border-red-500' : ''
                    }`}
                  >
                    <option value="">-- Select Approved Student --</option>
                    {students.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  {errors.selectedStudent && (
                    <p className="text-xs text-red-500 mt-1">{errors.selectedStudent}</p>
                  )}
                </div>
              )}

                      {/* 👇 Only students see this */}
          {!isLogin && role === 'student' && (
            <div>
              <label className="text-sm font-medium text-gray-700">Profile Picture (optional)</label>
              <input
                type="file"
                name="profilePicture"
                accept="image/*"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    profilePicture: e.target.files[0],
                  }))
                }
                className="w-full border px-4 py-2 rounded-md bg-blue-50"
              />
            </div>
          )}

              <button
                type="submit"
                className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-500 text-white font-semibold rounded-md hover:from-indigo-700 hover:to-purple-600 transition"
              >
                {isLogin ? 'Login' : 'Signup'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
