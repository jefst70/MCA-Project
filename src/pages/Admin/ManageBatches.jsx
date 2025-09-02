import React, { useEffect, useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ManageBatch = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [subject, setSubject] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [subjectTeacher, setSubjectTeacher] = useState('');
  const [newBatchName, setNewBatchName] = useState('');
  const [feeSummary, setFeeSummary] = useState({ pending: [], partial: [], paid: [] });

  const [batchStudents, setBatchStudents] = useState([]);
  const [showFeeTable, setShowFeeTable] = useState(false);
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [showStudents, setShowStudents] = useState(false);
  const [showSubjects, setShowSubjects] = useState(false);

  const [notification, setNotification] = useState({ message: '', type: '' });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: '', type: '' }), 3000);
  };

  const fetchBatches = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/batches');
    setBatches(res.data);
  };

  const fetchTeachers = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/teachers');
    setTeachers(res.data);
  };

  const fetchFeeSummary = async (batchId) => {
    const res = await axios.get(`http://localhost:5000/api/admin/fee/batch/${batchId}`);
    setFeeSummary(res.data);
  };

  const fetchBatchStudents = async (batchId) => {
    const res = await axios.get(`http://localhost:5000/api/admin/students/batch/${batchId}`);
    setBatchStudents(res.data);
  };

  useEffect(() => {
    fetchBatches();
    fetchTeachers();
  }, []);

  useEffect(() => {
    if (selectedBatchId) {
      const batch = batches.find(b => b._id === selectedBatchId);
      setSelectedBatch(batch);
      fetchFeeSummary(selectedBatchId);
      fetchBatchStudents(selectedBatchId);
    }
  }, [selectedBatchId, batches]);

  const handleCreateBatch = async () => {
    if (!newBatchName.trim()) return showNotification('Enter a batch name', 'error');
    try {
      const res = await axios.post('http://localhost:5000/api/admin/batches/create', { name: newBatchName });
      showNotification(`Batch '${res.data.name}' created successfully`);
      fetchBatches();
      setNewBatchName('');
    } catch {
      showNotification('Failed to create batch', 'error');
    }
  };

  const promoteBatch = async () => {
    try {
      await axios.put(`http://localhost:5000/api/admin/batches/promote/${selectedBatchId}`);
      fetchBatches();
      showNotification('Batch promoted successfully');
    } catch {
      showNotification('Promotion failed', 'error');
    }
  };

  const deleteBatch = async () => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/batches/${selectedBatchId}`);
        setSelectedBatchId('');
        setSelectedBatch(null);
        fetchBatches();
        setFeeSummary({ pending: [], partial: [], paid: [] });
        showNotification('Batch deleted successfully');
      } catch (err) {
        console.error('❌ Axios error:', err.response?.data || err.message);
        alert('Error deleting batch');
      }
    }
  };

  const assignSubject = async () => {
    if (!subject || !subjectCode || !subjectTeacher)
      return showNotification('All fields are required', 'error');
    await axios.put(`http://localhost:5000/api/admin/batches/assign-subject/${selectedBatchId}`, {
      subject,
      code: subjectCode,
      teacherId: subjectTeacher,
    });
    setSubject('');
    setSubjectCode('');
    setSubjectTeacher('');
    showNotification('Subject assigned successfully');
    fetchBatches(); // refresh subjects
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`Fee Summary - ${selectedBatch?.name}`, 14, 20);

    ['pending', 'partial', 'paid'].forEach((status, idx) => {
      const data = feeSummary[status]?.slice().sort((a, b) =>
        a.student.name.localeCompare(b.student.name)
      );

      if (data.length) {
        autoTable(doc, {
          startY: doc.lastAutoTable ? doc.lastAutoTable.finalY + 12 : 30,
          head: [[`#`, 'Student Name', 'Amount Paid', 'Balance', 'Status']],
          body: data.map((s, i) => [
            i + 1,
            s.student.name,
            `₹${s.amountPaid}`,
            `₹${s.balance}`,
            s.status,
          ]),
          styles: { fontSize: 10 },
          headStyles: { fillColor: [0, 0, 0], textColor: 255 },
        });
      }
    });

    doc.save(`${selectedBatch?.name}_FeeSummary.pdf`);
  };

  return (
    <div className="relative font-sans">
      {/* Decorative SVG */}
      <div className="w-full overflow-hidden">
        <svg viewBox="0 0 1440 200" className="w-full" preserveAspectRatio="none">
          <path
            fill="#726bff"
            fillOpacity="1"
            d="M0,160L60,144C120,128,240,96,360,80C480,64,600,64,720,90.7C840,117,960,171,1080,181.3C1200,192,1320,160,1380,144L1440,128V0H0Z"
          ></path>
        </svg>
      </div>

      {/* Notifications */}
      {notification.message && (
        <div
          className={`fixed top-4 right-6 px-4 py-2 rounded shadow-lg z-50 text-white transition-all duration-300 animate-fadeIn
          ${notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
        >
          {notification.message}
        </div>
      )}

      <div className="p-6 bg-secondary min-h-screen">
        <h2 className="text-3xl font-bold text-primary mb-6">Manage Batches</h2>

        {/* Create New Batch */}
        <div className="flex items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter batch name"
            value={newBatchName}
            onChange={(e) => setNewBatchName(e.target.value)}
            className="border border-gray-300 p-2 rounded w-60"
          />
          <button
            onClick={handleCreateBatch}
            className="bg-accent hover:bg-primary text-white px-4 py-2 rounded transition-all"
          >
            Create Batch
          </button>
        </div>

        {/* Select Batch Dropdown */}
        <select
          value={selectedBatchId}
          onChange={(e) => setSelectedBatchId(e.target.value)}
          className="border border-gray-300 p-2 rounded mb-6 w-full max-w-md"
        >
          <option value="">Select Batch</option>
          {batches.map(batch => (
            <option key={batch._id} value={batch._id}>
              {batch.name} - Sem {batch.semester}
            </option>
          ))}
        </select>

        {/* Selected Batch Info */}
        {selectedBatch && (
          <div className="bg-white shadow p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-2xl font-semibold text-accent">{selectedBatch.name}</h3>
                <p className="text-sm text-gray-500">Semester: {selectedBatch.semester}</p>
              </div>
              <div className="flex gap-2">
                {selectedBatch.semester < 4 && (
                  <button
                    onClick={promoteBatch}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Promote
                  </button>
                )}
                {selectedBatch.semester === 4 && (
                  <button
                    onClick={deleteBatch}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                )}
                <button
                  onClick={downloadPDF}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  Download PDF
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6 flex-wrap">
              <button
                onClick={() => setShowFeeTable(prev => !prev)}
                className="bg-primary hover:bg-accent text-white px-4 py-2 rounded"
              >
                {showFeeTable ? 'Hide Fee Summary' : 'Show Fee Summary'}
              </button>
              <button
                onClick={() => setShowAssignForm(prev => !prev)}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
              >
                {showAssignForm ? 'Hide Assign Subject' : 'Assign Subject'}
              </button>
              <button
                onClick={() => setShowStudents(prev => !prev)}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded"
              >
                {showStudents ? 'Hide Students' : 'Show Students'}
              </button>
              <button
                onClick={() => setShowSubjects(prev => !prev)}
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded"
              >
                {showSubjects ? 'Hide Subjects' : 'View Assigned Subjects'}
              </button>
            </div>

            {/* Assign Subject Form */}
            {showAssignForm && (
              <div className="mb-6 bg-secondary p-4 rounded">
                <h4 className="text-lg font-semibold mb-2">Assign Subject</h4>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    placeholder="Subject Name"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="border p-2 rounded w-44"
                  />
                  <input
                    type="text"
                    placeholder="Subject Code"
                    value={subjectCode}
                    onChange={(e) => setSubjectCode(e.target.value)}
                    className="border p-2 rounded w-44"
                  />
                  <select
                    value={subjectTeacher}
                    onChange={(e) => setSubjectTeacher(e.target.value)}
                    className="border p-2 rounded w-44"
                  >
                    <option value="">Select Teacher</option>
                    {teachers.map(t => (
                      <option key={t._id} value={t._id}>{t.name}</option>
                    ))}
                  </select>
                  <button
                    onClick={assignSubject}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                  >
                    Assign
                  </button>
                </div>
              </div>
            )}

            {/* Fee Summary Table */}
            {showFeeTable && (
              <div className="mt-6">
                <h4 className="text-xl font-semibold mb-2">Fee Summary</h4>
                {['pending', 'partial', 'paid'].map(status => (
                  <div key={status} className="mb-6">
                    <h5 className="text-md font-bold capitalize mb-2">{status} Students</h5>
                    {feeSummary[status]?.length === 0 ? (
                      <p className="text-sm text-gray-500">No students in this category.</p>
                    ) : (
                      <table className="min-w-full border rounded text-sm">
                        <thead className="bg-gray-200 text-gray-700">
                          <tr>
                            <th className="border px-2 py-1">#</th>
                            <th className="border px-2 py-1">Name</th>
                            <th className="border px-2 py-1">Amount Paid</th>
                            <th className="border px-2 py-1">Balance</th>
                            <th className="border px-2 py-1">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {feeSummary[status]
                            .slice()
                            .sort((a, b) => a.student.name.localeCompare(b.student.name))
                            .map((s, index) => (
                              <tr key={s._id} className="text-center">
                                <td className="border px-2 py-1">{index + 1}</td>
                                <td className="border px-2 py-1">{s.student.name}</td>
                                <td className="border px-2 py-1">₹{s.amountPaid}</td>
                                <td className="border px-2 py-1">₹{s.balance}</td>
                                <td className="border px-2 py-1 capitalize">{s.status}</td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Batch Students Table */}
            {showStudents && (
              <div className="mt-6">
                <h4 className="text-xl font-semibold mb-2">Batch Students</h4>
                {batchStudents.length === 0 ? (
                  <p className="text-sm text-gray-500">No students found in this batch.</p>
                ) : (
                  <table className="min-w-full border rounded text-sm">
                    <thead className="bg-gray-200 text-gray-700">
                      <tr>
                        <th className="border px-2 py-1">#</th>
                        <th className="border px-2 py-1">Name</th>
                        <th className="border px-2 py-1">Email</th>
                        <th className="border px-2 py-1">Semester</th>
                        
                      </tr>
                    </thead>
                    <tbody>
                      {batchStudents.map((s, index) => (
                        <tr key={s._id} className="text-center">
                          <td className="border px-2 py-1">{index + 1}</td>
                          <td className="border px-2 py-1">{s.name}</td>
                          <td className="border px-2 py-1">{s.email}</td>
                          <td className="border px-2 py-1">{s.semester}</td>
                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Assigned Subjects */}
            {showSubjects && (
              <div className="mt-6">
                <h4 className="text-xl font-semibold mb-4">Assigned Subjects</h4>
                {selectedBatch.subjectsBySemester?.length === 0 ? (
                  <p className="text-sm text-gray-500">No subjects assigned yet.</p>
                ) : (
                  selectedBatch.subjectsBySemester.map(sem => (
                    <div key={sem.semester} className="mb-6">
                      <h5 className="text-md font-bold mb-2">Semester {sem.semester}</h5>
                      {sem.subjects.length === 0 ? (
                        <p className="text-sm text-gray-500">No subjects in this semester.</p>
                      ) : (
                        <table className="min-w-full border rounded text-sm">
                          <thead className="bg-gray-200 text-gray-700">
                            <tr>
                              <th className="border px-2 py-1">#</th>
                              <th className="border px-2 py-1">Subject</th>
                              <th className="border px-2 py-1">Code</th>
                              <th className="border px-2 py-1">Teacher</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sem.subjects.map((subj, idx) => {
                              const teacher = teachers.find(t => t._id === subj.teacher);
                              return (
                                <tr key={idx} className="text-center">
                                  <td className="border px-2 py-1">{idx + 1}</td>
                                  <td className="border px-2 py-1">{subj.name}</td>
                                  <td className="border px-2 py-1">{subj.code}</td>
                                  <td className="border px-2 py-1">{teacher?.name || 'N/A'}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageBatch;
