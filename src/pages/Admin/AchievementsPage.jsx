import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', photo: null });
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchAchievements(); }, []);

  const fetchAchievements = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/content/achievements');
    setAchievements(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    if (form.photo) formData.append('photo', form.photo);

    if (editId) {
      await axios.put(`http://localhost:5000/api/admin/content/achievements/${editId}`, formData);
    } else {
      await axios.post('http://localhost:5000/api/admin/content/achievements', formData);
    }

    setForm({ title: '', description: '', photo: null });
    setEditId(null);
    fetchAchievements();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/content/achievements/${id}`);
    fetchAchievements();
  };

  const handleEdit = (item) => {
    setForm({ title: item.title, description: item.description });
    setEditId(item._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative p-8 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-indigo-700 flex items-center gap-2">
        🏆 Manage Achievements
      </h2>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/70 backdrop-blur-md border border-gray-300 rounded-xl shadow-md p-8 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Upload Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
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

        <button
          type="submit"
          className={`w-full md:w-fit px-8 py-3 rounded-lg text-white font-semibold shadow-md transition duration-300 
            ${editId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}
        >
          {editId ? 'Update Achievement' : 'Add Achievement'}
        </button>
      </form>

      {/* Achievement Cards */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <div
            key={item._id}
            className="bg-white/80 backdrop-blur-md border border-gray-300 rounded-xl shadow-md p-5 flex flex-col"
          >
            <h3 className="text-xl font-semibold text-indigo-800 mb-1">{item.title}</h3>
            <p className="text-gray-700 mb-2 text-sm">{item.description}</p>
            {item.photo && (
              <img
                src={`http://localhost:5000/content/${item.photo.replace('uploads/', '')}`}
                alt="Achievement"
                className="rounded-lg mt-2 border h-48 object-cover"
              />
            )}
            <div className="flex gap-4 mt-4">
              <button
                onClick={() => handleEdit(item)}
                className="text-blue-600 font-medium hover:underline"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDelete(item._id)}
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
