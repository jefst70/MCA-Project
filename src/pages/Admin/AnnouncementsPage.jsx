// src/pages/admin/AnnouncementsPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchAnnouncements(); }, []);

  const fetchAnnouncements = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/content/announcements');
    setAnnouncements(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/api/admin/content/announcements/${editId}`, { message });
    } 
    else {
      await axios.post(`http://localhost:5000/api/admin/content/announcements`, { message })
    }

    setMessage('');
    setEditId(null);
    fetchAnnouncements();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/content/announcements/${id}`);
    fetchAnnouncements();
  };

  const handleEdit = (item) => {
    setMessage(item.message);
    setEditId(item._id);
  };

  return (
    <div className="w-full h-full px-6 py-8 bg-gradient-to-br from-purple-50 to-blue-100 overflow-auto">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold text-gray-800 mb-8">📢 Manage Announcements</h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-md border border-white/30 rounded-xl shadow-lg p-6 mb-10 space-y-4"
        >
          <textarea
            className="w-full p-4 text-lg rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            rows={4}
            placeholder="Write your announcement..."
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition shadow-md"
            >
              {editId ? 'Update' : 'Add'} Announcement
            </button>
          </div>
        </form>

        <ul className="space-y-6">
          {announcements.map((item) => (
            <li
              key={item._id}
              className="bg-white/70 backdrop-blur-md border border-white/30 p-5 rounded-xl shadow flex justify-between items-start"
            >
              <p className="text-gray-900 text-lg w-full pr-4">{item.message}</p>
              <div className="flex flex-col gap-2 text-sm">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-indigo-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
