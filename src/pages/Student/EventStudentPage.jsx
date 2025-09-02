import { useEffect, useState } from 'react';
import { getEvents } from '../../api/publicData';
import { motion } from 'framer-motion';

export default function EventPage() {
  const [events, setEvents] = useState([]);
  const fallbackImage = 'https://via.placeholder.com/1280x720?text=Event+Image';

  useEffect(() => {
    getEvents()
      .then(res => setEvents(res.data))
      .catch(err => console.error('Error fetching events:', err));
  }, []);

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-indigo-900 to-purple-900 p-6 text-white flex justify-center items-start overflow-y-auto">
      <div className="w-full max-w-6xl bg-[#2c2d50] shadow-lg rounded-2xl p-6 space-y-6 border border-indigo-800">
        <h2 className="text-3xl font-extrabold text-white mb-8 border-b border-indigo-400 pb-3 tracking-wide text-center">
          🎉 Campus Events
        </h2>

        {events.length === 0 ? (
          <p className="text-gray-300 text-center">No events available at the moment.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((e, index) => (
              <motion.div
                key={e._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-indigo-500/50 transition duration-300 ease-in-out overflow-hidden"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={e.photo ? `http://localhost:5000/${e.photo}` : fallbackImage}
                    alt={e.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-white mb-1 tracking-wide">
                    {e.title}
                  </h3>
                  <p className="text-sm text-gray-300 mb-3 line-clamp-3">
                    {e.description}
                  </p>
                  <p className="text-xs text-indigo-300 italic">
                    📅{' '}
                    {new Date(e.date).toLocaleDateString(undefined, {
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
