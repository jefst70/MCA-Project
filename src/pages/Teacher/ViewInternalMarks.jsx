import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ViewInternalMarks() {
  const { batchId, semester, subjectId } = useParams();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subjectName, setSubjectName] = useState('');
  const [teacherName, setTeacherName] = useState('');

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/teacher/internal-marks/${batchId}/${semester}/${subjectId}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
          }
        );

        setMarks(data.marks);
        setSubjectName(data.subject);
        setTeacherName(data.teacher);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch marks:', err);
      }
    };

    fetchMarks();
  }, [batchId, semester, subjectId]);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Internal Marks Report (Normalized)', 14, 20);
    doc.setFontSize(12);
    doc.text(`Semester: ${semester}`, 14, 30);
    doc.text(`Subject: ${subjectName}`, 14, 37);
    doc.text(`Teacher: ${teacherName}`, 14, 44);

    const tableData = marks.map((mark, index) => [
      index + 1,
      mark.name,
      mark.email,
      mark.normalizedMarks.internal1,
      mark.normalizedMarks.internal2,
      mark.normalizedMarks.model,
      mark.assignment1,
      mark.assignment2,
      mark.normalizedMarks.total,
    ]);

    autoTable(doc, {
      startY: 50,
      head: [['#', 'Name', 'Email', 'Int.1 (10)', 'Int.2 (10)', 'Model (20)', 'Assign.1 (5)', 'Assign.2 (5)', 'Total (50)']],
      body: tableData,
    });

    doc.save(`InternalMarks_Sem${semester}_${subjectName}.pdf`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Internal Marks (Normalized to 50)</h2>
      <button
        onClick={downloadPDF}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Download PDF
      </button>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="p-2 border">#</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Int.1 (10)</th>
                <th className="p-2 border">Int.2 (10)</th>
                <th className="p-2 border">Model (20)</th>
                <th className="p-2 border">Assign.1 (5)</th>
                <th className="p-2 border">Assign.2 (5)</th>
                <th className="p-2 border font-bold">Total (50)</th>
              </tr>
            </thead>
            <tbody>
              {marks.map((mark, idx) => (
                <tr key={idx} className="text-center">
                  <td className="border p-2">{idx + 1}</td>
                  <td className="border p-2">{mark.name}</td>
                  <td className="border p-2">{mark.email}</td>
                  <td className="border p-2">{mark.normalizedMarks.internal1}</td>
                  <td className="border p-2">{mark.normalizedMarks.internal2}</td>
                  <td className="border p-2">{mark.normalizedMarks.model}</td>
                  <td className="border p-2">{mark.assignment1}</td>
                  <td className="border p-2">{mark.assignment2}</td>
                  <td className="border p-2 font-bold">{mark.normalizedMarks.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
