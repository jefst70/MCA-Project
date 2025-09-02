// src/pages/student/MarksReport.jsx
import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer
} from 'recharts';
import html2pdf from 'html2pdf.js';

const MarksReport = () => {
  const { studentId, batch, semester } = useLocation().state || {};
  const [subjects, setSubjects] = useState([]);
  const [internalMarks, setInternalMarks] = useState([]);
  const reportRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/subjects/${semester}`);
        setSubjects(res.data.subjects);
      } catch (err) {
        console.error("Error fetching subjects:", err);
      }
    };

    const fetchMarks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/marks/${studentId}/${semester}`);
        setInternalMarks(res.data.subjects); // response.subjects contains marks
      } catch (err) {
        console.error("Error fetching marks:", err);
      }
    };

    fetchSubjects();
    fetchMarks();
  }, [studentId, semester]);

  const chartData = internalMarks.map(item => ({
    subject: item.subjectName,
    internal1: item.internal1 ?? null,
    internal2: item.internal2 ?? null,
    model: item.model ? item.model / 2 : null,
  }));

  const downloadPDF = () => {
    const element = reportRef.current;
    const opt = {
      margin: 0.5,
      filename: `Semester_${semester}_Marks_Report.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const startAssessment = (subjectId, subjectName, level) => {
    navigate('/student/assess-weakness', {
      state: { subjectId, subjectName, studentId, semester, level }
    });
  };

  const startImprovementExam = (subjectId, subjectName, level) => {
    navigate('/student/improve-level', {
      state: { subjectId, subjectName, studentId, semester, level }
    });
  };

  return (
    <div className="p-6 bg-white rounded shadow-md">
      <div ref={reportRef}>
        <h2 className="text-2xl font-bold mb-4">Semester {semester} - Marks Report</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis domain={[0, 50]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="internal1" stroke="#8884d8" name="Internal 1" />
            <Line type="monotone" dataKey="internal2" stroke="#82ca9d" name="Internal 2" />
            <Line type="monotone" dataKey="model" stroke="#ffc658" name="Model (scaled)" />
          </LineChart>
        </ResponsiveContainer>

        <table className="w-full mt-6 border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Subject</th>
              <th className="border px-4 py-2">Internal 1</th>
              <th className="border px-4 py-2">Internal 2</th>
              <th className="border px-4 py-2">Model (Scaled)</th>
              <th className="border px-4 py-2">Predicted Final</th>
              <th className="border px-4 py-2">Level</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {internalMarks.map((item, idx) => (
              <tr key={idx}>
                <td className="border px-4 py-2">{item.subjectName}</td>
                <td className="border px-4 py-2">{item.internal1 ?? 'N/A'}</td>
                <td className="border px-4 py-2">{item.internal2 ?? 'N/A'}</td>
                <td className="border px-4 py-2">{item.model ? (item.model / 2).toFixed(2) : 'N/A'}</td>
                <td className="border px-4 py-2">{item.predictedFinal?.toFixed(2) ?? 'N/A'}</td>
                <td className="border px-4 py-2">{item.level ?? 'N/A'}</td>
                <td className="border px-4 py-2 space-y-1">
                  <button
                    className="bg-yellow-400 text-white px-2 py-1 rounded mr-1"
                    onClick={() => startAssessment(item.subjectId, item.subjectName, item.level)}
                  >
                    Assess Weakness
                  </button>
                  {item.level !== 1 && (
                    <button
                      className="bg-green-500 text-white px-2 py-1 rounded"
                      onClick={() => startImprovementExam(item.subjectId, item.subjectName, item.level)}
                    >
                      Improve Level
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={downloadPDF}
        className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Download PDF
      </button>
    </div>
  );
};

export default MarksReport;
