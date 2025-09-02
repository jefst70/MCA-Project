import { useState, useEffect } from 'react';
import axios from 'axios';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', photo: null, date: '' });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/content/events');
      setEvents(res.data);
    } catch {
      showMessage('Failed to load events', 'error');
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('date', form.date);
    if (form.photo) formData.append('photo', form.photo);

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/admin/content/events/${editId}`, formData);
        showMessage('✅ Event updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/admin/content/events', formData);
        showMessage('✅ Event added successfully');
      }
      setForm({ title: '', description: '', photo: null, date: '' });
      setEditId(null);
      fetchEvents();
    } catch {
      showMessage('❌ Failed to submit event', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/content/events/${id}`);
      showMessage('🗑️ Event deleted');
      fetchEvents();
    } catch {
      showMessage('❌ Failed to delete event', 'error');
    }
  };

  const handleEdit = (event) => {
    setForm({
      title: event.title,
      description: event.description,
      date: event.date ? event.date.split('T')[0] : '',
    });
    setEditId(event._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative p-8 max-w-6xl mx-auto">
      {/* Message */}
      {message && (
        <div
          className={`fixed top-6 right-6 px-4 py-2 rounded shadow-md text-white z-50 
          ${message.type === 'error' ? 'bg-red-500' : 'bg-green-600'}`}
        >
          {message.text}
        </div>
      )}

      <h2 className="text-4xl font-bold mb-8 text-indigo-700 flex items-center gap-2">
        📸 Manage Events
      </h2>

      {/* Event Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/70 backdrop-blur-md border border-gray-300 rounded-xl shadow-lg p-8 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Event Title</label>
            <input
              type="text"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Event Date</label>
            <input
              type="date"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea
            rows={3}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Event Photo (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
          />
        </div>

        <button
          type="submit"
          className={`w-full md:w-fit px-8 py-3 rounded-lg text-white font-semibold shadow-md transition duration-300 
            ${editId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}
        >
          {editId ? 'Update Event' : 'Add Event'}
        </button>
      </form>

      {/* Event List */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white/80 backdrop-blur-md border border-gray-300 rounded-xl shadow-md p-4 flex flex-col"
          >
            <h3 className="text-xl font-semibold text-indigo-800 mb-1">{event.title}</h3>
            <p className="text-gray-700 mb-2 text-sm">{event.description}</p>
            <span className="text-sm text-gray-500 mb-2">📅 {new Date(event.date).toLocaleDateString()}</span>
            {event.photo && (
              <img
                src={`http://localhost:5000/content/${event.photo.replace('uploads/', '')}`}
                alt="Event"
                className="rounded-lg mt-2 border h-48 object-cover"
              />
            )}
            <div className="flex gap-4 mt-4">
              <button
                onClick={() => handleEdit(event)}
                className="text-blue-600 font-medium hover:underline"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDelete(event._id)}
                className="text-red-600 font-medium hover:underline"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
