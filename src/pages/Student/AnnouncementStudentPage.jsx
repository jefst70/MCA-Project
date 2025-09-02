import { useEffect, useState } from 'react';
import { getAnnouncements } from '../../api/publicData';
import { motion } from 'framer-motion';
import { FaBullhorn } from 'react-icons/fa';

export default function AnnouncementPage() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    getAnnouncements()
      .then((res) => setAnnouncements(res.data))
      .catch((err) => console.error('Error fetching announcements:', err));
  }, []);

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-indigo-900 to-purple-900 p-6 text-white flex justify-center items-start overflow-y-auto">
   <div className="w-full max-w-5xl bg-[#2c2d50] shadow-lg rounded-2xl p-6 space-y-6 border border-indigo-800">

        {/* Header */}
        <div className="flex items-center gap-3 text-indigo-300">
          <FaBullhorn className="text-2xl" />
          <h2 className="text-xl font-semibold tracking-wide">
            📢 Announcements
          </h2>
        </div>

        {/* Announcements */}
        {announcements.length === 0 ? (
          <p className="text-gray-300 text-center">No announcements found.</p>
        ) : (
          <div className="space-y-4">
            {announcements.map((a, index) => (
              <motion.div
                key={a._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="bg-[#1f203a] border border-indigo-700 p-4 rounded-lg shadow hover:shadow-indigo-400 transition"
              >
                <p className="text-white text-lg">{a.message}</p>
                <p className="text-sm text-indigo-300 mt-2">
                  📅{' '}
                  {new Date(a.date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
