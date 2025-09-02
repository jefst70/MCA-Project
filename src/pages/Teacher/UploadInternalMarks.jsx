// src/pages/teacher/UploadInternalMarks.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import axios from 'axios';

const UploadInternalMarks = () => {
  const { batchId, semester, subjectId } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const code = queryParams.get('code');
  const subjectName = queryParams.get('name');

  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      if (!batchId) return;
      try {
        const { data } = await axios.get(`http://localhost:5000/api/teacher/students/fetch/${batchId}`);
        setStudents(data);
      } catch (err) {
        console.error('Failed to fetch students:', err.response?.data || err.message);
      }
    };
    fetchStudents();
  }, [batchId]);

  const handleChange = (studentId, field, value) => {
    setMarks((prevMarks) => {
      const existing = prevMarks.find((m) => m.studentId === studentId);
      if (existing) {
        return prevMarks.map((m) =>
          m.studentId === studentId ? { ...m, [field]: Number(value) } : m
        );
      } else {
        return [...prevMarks, { studentId, [field]: Number(value) }];
      }
    });
  };

  const handleSubmit = async () => {
  try {
    const payload = {
      batchId,
      semester,
      subjectId,
      code,
      marks,
    };

    console.log("📤 Payload to upload:", payload); // ✅ DEBUG: Inspect before POST

    const { data } = await axios.post(
      'http://localhost:5000/api/teacher/internal-marks/upload',
      payload,
      {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      }
    );

    console.log("✅ Server response:", data); // ✅ DEBUG: What server returned
    setMessage(data.message);
  } catch (err) {
    console.error("❌ Upload failed:", err.response?.data || err.message); // ✅ See actual server error
    setMessage('Upload failed');
  }
};

  const handlePrediction = async () => {
    try {
      const cleanedMarks = marks.map(m => ({
        studentId: m.studentId,
        internal1: m.internal1 || 0,
        internal2: m.internal2 || 0,
        model: m.model || 0,
        assignment1: m.assignment1 || 0,
        assignment2: m.assignment2 || 0,
      }));

      const { data } = await axios.post('http://localhost:5000/api/teacher/internal-marks/predict', {
        internalMarks: cleanedMarks,
        code,
      });

      const predicted = data.predictions;

      setMarks((prev) =>
        prev.map((m, i) => ({
          ...m,
          predictedFinal: predicted[i],
        }))
      );

      setMessage('Prediction successful!');
    } catch (err) {
      console.error('Prediction failed:', err);
      setMessage('Prediction failed');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Upload Internal Marks for {subjectName}</h2>
      {students.map((student) => {
        const studentMark = marks.find((m) => m.studentId === student._id);

        return (
          <div key={student._id} className="mb-4 border p-4 rounded bg-gray-50">
            <p><strong>{student.name}</strong> ({student.rollNumber})</p>
                      <div className="grid grid-cols-5 gap-2 mt-2">
              {['internal1', 'internal2', 'model', 'assignment1', 'assignment2'].map((field) => (
                <input
                  key={field}
                  type="number"
                  placeholder={field}
                  className="border px-2 py-1 rounded"
                  value={studentMark?.[field] ?? ''}
                  onChange={(e) => handleChange(student._id, field, e.target.value)}
                />
              ))}
            </div>

            {studentMark?.predictedFinal !== undefined && (
              <p className="mt-2 text-purple-700">
                🎯 Predicted Final Mark: <strong>{studentMark.predictedFinal.toFixed(2)}</strong>/100
              </p>
            )}
          </div>
        );
      })}

      <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded mr-4">
        Submit Marks
      </button>
      <button onClick={handlePrediction} className="bg-orange-500 text-white px-4 py-2 rounded">
        Predict Final Marks
      </button>
      {message && <p className="mt-3 text-green-600">{message}</p>}
    </div>
  );
};

export default UploadInternalMarks;