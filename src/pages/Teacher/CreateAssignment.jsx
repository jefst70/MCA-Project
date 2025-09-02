import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateAssignment = () => {
   const { batchId, semester, subjectId, subjectName } = useParams();
  const navigate = useNavigate();
const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
  e.preventDefault();
  const form = new FormData();
  form.append('title', formData.title);
  form.append('description', formData.description);
  form.append('batchId', batchId);
  form.append('semester', semester);
  form.append('subjectName', subjectName);
  form.append('subjectId', subjectId);
  form.append('startDate', formData.startDate);
  form.append('endDate', formData.endDate);
  if (file) form.append('file', file);

  try {
    await axios.post('http://localhost:5000/api/teacher/assignments', form, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'multipart/form-data'
      }
    });

    setMessage('Assignment created successfully!');
    setTimeout(() => navigate(-1), 1500);
  } catch (err) {
    console.error(err);
    setMessage(err.response?.data?.message || 'Error creating assignment');
  }
};

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Create Assignment</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow-md p-4 rounded-lg">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        ></textarea>
        

<input
  type="file"
  name="file"
  accept=".pdf,image/*"
  onChange={e => setFile(e.target.files[0])}
  className="w-full p-2 border rounded"
/>

        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Submit Assignment
        </button>
      </form>
      {message && <p className="mt-4 text-center text-sm text-blue-600">{message}</p>}
    </div>
  );
};

export default CreateAssignment;
