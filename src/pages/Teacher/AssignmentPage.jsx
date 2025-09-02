import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const AssignmentPage = () => {
  const { batchId } = useParams();
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');

  const fetchAssignments = async () => {
    const res = await axios.get(`http://localhost:5000/api/assignments/batch/${batchId}`);
    setAssignments(res.data);
  };

  const createAssignment = async () => {
    await axios.post(`http://localhost:5000/api/assignments/create`, {
      batchId,
      title,
      deadline
    });
    setTitle('');
    setDeadline('');
    fetchAssignments();
  };

  useEffect(() => {
    fetchAssignments();
  }, [batchId]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Assignments for Batch</h2>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Create New Assignment</h3>
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 mr-2"
        />
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="border p-2 mr-2"
        />
        <button
          onClick={createAssignment}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Assignment
        </button>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Existing Assignments</h3>
        <ul>
          {assignments.map((a) => (
            <li key={a._id} className="border p-2 mb-2 rounded">
              <strong>{a.title}</strong> – Due: {new Date(a.deadline).toLocaleString()}
              <div>Status: {a.status}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AssignmentPage;
