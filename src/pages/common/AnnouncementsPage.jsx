// src/pages/common/AnnouncementsPage.jsx
import { useEffect, useState } from 'react';
import { getAnnouncements } from '../../api/publicData';

export default function AnnouncementPage() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    getAnnouncements()
      .then((res) => setAnnouncements(res.data))
      .catch((err) => console.error('Error fetching announcements:', err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-red-700">📢 Announcements</h2>
      <div className="space-y-4">
        {announcements.map((a) => (
          <div key={a._id} className="bg-white p-4 rounded shadow-md">
            <p className="text-gray-800">{a.message}</p>
            <p className="text-sm text-gray-500 mt-1">{new Date(a.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
