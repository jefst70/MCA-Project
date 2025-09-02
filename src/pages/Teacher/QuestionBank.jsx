// src/pages/teacher/QuestionBankUpload.jsx
import React, { useState } from 'react';
import axios from 'axios';

export default function QuestionBankUpload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) return setMessage('⚠️ Please select a file before uploading.');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const { data } = await axios.post(
        'http://localhost:5000/api/question-bank/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setMessage(`✅ ${data.message}`);
    } catch (err) {
      console.error(err);
      setMessage('❌ Upload failed. Please check your file format.');
    }
  };

  return (
    <div className="pt-20 pl-64 pr-6 pb-10 min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">📘 Upload Question Bank</h2>

        {/* File Input */}
        <input
          type="file"
          accept=".xlsx"
          onChange={handleFileChange}
          className="mb-4 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />

        {/* Template Download Link */}
        <div className="mb-4 text-sm">
          <a
            href="/files/question-template.xlsx"
            download
            className="text-blue-600 hover:underline"
          >
            ⬇️ Download Excel Template
          </a>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-700 p-4 text-sm rounded mb-4">
          <p><strong>Instructions:</strong></p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Only <code>.xlsx</code> files are allowed.</li>
            <li>Excel should include the following headers (in order):</li>
            <li><code>Code, Topic, Type, Question, Options, Answer, Level</code></li>
            <li>Make sure all columns are filled properly before uploading.</li>
          </ul>
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          Upload
        </button>

        {/* Status Message */}
        {message && (
          <p className="mt-4 text-sm text-gray-700">{message}</p>
        )}
      </div>
    </div>
  );
}
