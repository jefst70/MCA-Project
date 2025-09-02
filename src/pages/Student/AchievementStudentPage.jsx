import { useEffect, useState } from 'react';
import { getAchievements } from '../../api/publicData';
import { motion } from 'framer-motion';

export default function AchievementPage() {
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    getAchievements()
      .then((res) => setAchievements(res.data))
      .catch((err) => console.error('Error fetching achievements:', err));
  }, []);

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-indigo-900 to-purple-900 p-6 text-white flex justify-center items-start overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#2c2d50] shadow-lg rounded-2xl p-6 space-y-6 border border-indigo-800">
        <h2 className="text-3xl font-extrabold text-white mb-8 border-b border-indigo-400 pb-3 tracking-wide text-center">
          🏆 Achievements
        </h2>

        {achievements.length === 0 ? (
          <p className="text-gray-300 text-center">No achievements found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((a, index) => (
              <motion.div
                key={a._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-indigo-500/50 transition duration-300 ease-in-out overflow-hidden"
              >
                {a.photo && (
                  <div className="h-48 w-full overflow-hidden">
                    <img
                      src={`http://localhost:5000/${a.photo}`}
                      alt={a.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-white mb-1 tracking-wide">
                    {a.title}
                  </h3>
                  <p className="text-sm text-gray-300 mb-3">{a.description}</p>
                  <p className="text-xs text-indigo-300 font-medium">
                    📅{' '}
                    {new Date(a.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
