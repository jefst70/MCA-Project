import { useEffect, useState } from 'react';
import { getEvents } from '../../api/publicData';

export default function EventPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents()
      .then((res) => setEvents(res.data))
      .catch((err) => console.error('Error fetching events:', err));
  }, []);

  const fallbackImage = 'https://via.placeholder.com/1280x720?text=Event+Image';

  return (
    <div className="relative p-6 min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-extrabold text-green-700 mb-2 tracking-tight">
          🎉 Upcoming Events
        </h2>
        <p className="text-gray-600 text-lg">Stay tuned for exciting campus moments!</p>
      </div>

      {/* All Events Grid */}
      <div className="max-w-7xl mx-auto">
        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
          🗂️ All Events
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.length === 0 ? (
            <p className="col-span-full text-center text-gray-500">
              No events available at the moment.
            </p>
          ) : (
            events.map((e) => (
              <div
                key={e._id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <img
                  src={`http://localhost:5000/${e.photo}` || fallbackImage}
                  alt={e.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-green-700 mb-1">{e.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{e.description}</p>
                  <p className="text-xs text-gray-500 mt-2 italic">
                    📅 {new Date(e.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
