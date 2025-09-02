import { useEffect, useState } from 'react';
import { getAchievements } from '../../api/publicData';

export default function AchievementPage() {
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    getAchievements()
      .then((res) => setAchievements(res.data))
      .catch((err) => console.error('Error fetching achievements:', err));
  }, []);

  return (
    <div className="pt-20 pl-64 pr-6 pb-10 min-h-screen bg-gray-100 overflow-y-auto">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8">🏆 Achievements</h2>

      {achievements.length === 0 ? (
        <p className="text-gray-600 text-center">No achievements found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a) => (
            <div
              key={a._id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 ease-in-out overflow-hidden"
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
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{a.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{a.description}</p>
                <p className="text-sm text-gray-500">
                  📅 {new Date(a.date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
