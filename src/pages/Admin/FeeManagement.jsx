// src/pages/admin/FeeManagement.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FeeManagement = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState('');
  const [students, setStudents] = useState([]);
  const [feeUpdates, setFeeUpdates] = useState({});

  useEffect(() => {
  const fetchBatches = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/batches');
      console.log("Batches response:", response.data);  // Check this
      setBatches(response.data);
      console.log("Stored Token:", localStorage.getItem("token"));

    } catch (err) {
      console.error("Failed to fetch batches", err);
    }
  };

  fetchBatches();
}, []);


  const handleBatchChange = async (e) => {
    const batchId = e.target.value;
    setSelectedBatch(batchId);
    try {
      const { data } = await axios.get(`http://localhost:5000/api/admin/fees/batch/${batchId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setStudents(data);
      const initialUpdates = {};
      data.forEach((student) => {
        initialUpdates[student._id] = student.fee.paid;
      });
      setFeeUpdates(initialUpdates);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleFeeChange = (studentId, value) => {
    setFeeUpdates({ ...feeUpdates, [studentId]: Number(value) });
  };

  const handleSubmit = async () => {
    const updates = Object.entries(feeUpdates).map(([studentId, paid]) => ({
      studentId,
      paid,
    }));
    try {
      await axios.put('http://localhost:5000/api/admin/fees/update', { updates }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      alert('Fee details updated successfully');
    } catch (error) {
      console.error('Error updating fees:', error);
      alert('Failed to update fee details');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Fee Management</h2>
      <div className="mb-4">
        <label className="mr-2">Select Batch:</label>
        <select value={selectedBatch} onChange={handleBatchChange}>
          <option value="">--Select--</option>
          {batches.map((batch) => (
            <option key={batch._id} value={batch._id}>
              {batch.name}
            </option>
          ))}
        </select>
      </div>
      {students.length > 0 && (
        <table className="table-auto w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Paid</th>
              <th>Pending</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const paid = feeUpdates[student._id] || 0;
              const pending = student.fee.total - paid;
              return (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <input
                      type="number"
                      value={paid}
                      onChange={(e) => handleFeeChange(student._id, e.target.value)}
                      className="border px-2 py-1 rounded"
                    />
                  </td>
                  <td>{pending}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {students.length > 0 && (
        <button onClick={handleSubmit} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Update Fees
        </button>
      )}
    </div>
  );
};

export default FeeManagement;
