// File: client/src/components/Navbar.jsx
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <span onClick={() => handleNavClick('home')} className="text-2xl font-bold text-[#726bff] cursor-pointer">
          Campus Connect
        </span>
        <div className="flex items-center space-x-6 text-gray-700 font-medium">
          <span onClick={() => handleNavClick('home')} className="hover:text-[#726bff] cursor-pointer">Home</span>
          <span onClick={() => handleNavClick('about')} className="hover:text-[#726bff] cursor-pointer">About</span>
          <span onClick={() => handleNavClick('review')} className="hover:text-[#726bff] cursor-pointer">Review</span>
          <button onClick={() => navigate('/auth')} className="px-4 py-2 bg-[#726bff] text-white rounded-full hover:bg-indigo-600">
            Sign In/Up
          </button>
          
        </div>
      </div>
    </nav>
  );
}
