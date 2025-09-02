import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Login() {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
        role,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('name', res.data.name);

      switch (role.toLowerCase()) {
        case 'admin':
          navigate('/admin/home');
          break;
        case 'student':
          navigate('/student/home');
          break;
        case 'parent':
          navigate('/parent/home');
          break;
        case 'teacher':
          navigate('/teacher/home');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex items-center justify-center px-4">
        <Navbar/>
<div className="relative max-w-md w-full rounded-2xl p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-glow-border bg-[length:400%_400%]">
        <div className="bg-white rounded-2xl p-8 space-y-6 shadow-xl">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-blue-700">Welcome Back</h1>
            <p className="text-sm text-gray-500 mt-1">Login to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Select with styling */}
            <div className="relative">
  <label className="block text-sm font-medium text-gray-700 mb-1">Select Role</label>
  <div className="relative">
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="block w-full appearance-none px-4 py-2 pr-10 bg-white border border-gray-300 text-gray-800 rounded-lg shadow-sm transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400"
    >
      <option value="student">Student</option>
      <option value="teacher">Teacher</option>
      <option value="parent">Parent</option>
      <option value="admin">Admin</option>
    </select>

    {/* Chevron Icon */}
    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
      <svg
        className="w-5 h-5 text-gray-500"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
</div>


            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg transition duration-300"
            >
              Login
            </button>
          </form>

          {/* Footer Links */}
          <div className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{' '}
            <span
              className="text-blue-600 font-medium cursor-pointer hover:underline"
              onClick={() => navigate('/signup')}
            >
              Sign up
            </span>
          </div>

          <div className="text-center mt-2">
            <span
              onClick={() => navigate('/')}
              className="text-xs text-gray-500 cursor-pointer hover:underline"
            >
              Back to Home
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
