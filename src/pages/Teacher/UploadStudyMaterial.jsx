import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function UploadStudyMaterial() {
  const { batchId, semester, subjectId, subjectName } = useParams(); // include subjectName

  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMessage('Please choose a file');

    const formData = new FormData();
    formData.append('batchId', batchId);
  formData.append('semester', semester);
    formData.append('subject', subjectId);
  formData.append('subjectName', decodeURIComponent(subjectName)); // Add this line
    formData.append('title', title);
  formData.append('file', file);


    try {
      const { data } = await axios.post(
        'http://localhost:5000/api/teacher/study-material/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setMessage(data.message);
    } catch (err) {
      console.error(err);
      setMessage('Upload failed');
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-semibold mb-4">Upload Study Material</h2>
      <form onSubmit={handleUpload} className="space-y-4">
        <input
          type="text"
          placeholder="Enter title"
          className="w-full p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="file"
          className="w-full p-2 border rounded"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Upload
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
