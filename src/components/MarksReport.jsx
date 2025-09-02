import { useEffect, useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import MarksChart from './MarksChart';
import { useLocation, useNavigate } from 'react-router-dom';

export default function MarksReport() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};
  const studentId = state.studentId || localStorage.getItem('studentId');
  const batch = state.batch || localStorage.getItem('batch');
  const currentSemester = state.semester || localStorage.getItem('semester');

  const [semester, setSemester] = useState(parseInt(currentSemester));
  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState([]);
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    if (!batch || !semester || !studentId) return;

    axios.get(`http://localhost:5000/api/student/progress/info/${studentId}`)
      .then(res => setStudentName(res.data.name))
      .catch(console.error);

    axios.get(`http://localhost:5000/api/student/progress/subjects/${batch}/${semester}`)
      .then(res => setSubjects(res.data.subjects))
      .catch(console.error);

    axios.get(`http://localhost:5000/api/student/progress/marks/${studentId}/${batch}/${semester}`)
      .then(res => setMarks(res.data))
      .catch(console.error);
  }, [semester, batch, studentId]);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(`Progress Report - Semester ${semester}`, 14, 16);
    doc.text(`Name: ${studentName}`, 14, 25);

    const rows = subjects.map(sub => {
      const found = marks.find(m => m.subjectId === sub._id);
      return [
        sub.name,
        found?.internal1 ?? 'N/A',
        found?.internal2 ?? 'N/A',
        found?.model ?? 'N/A',
        found?.assignment1 ?? 'N/A',
        found?.assignment2 ?? 'N/A',
        found?.predictedFinal?.toFixed(2) ?? 'N/A',
        found?.level ?? 'N/A',
      ];
    });

    autoTable(doc, {
      head: [['Subject', 'Internal 1', 'Internal 2', 'Model', 'Assignment 1', 'Assignment 2', 'Predicted Final', 'Level']],
      body: rows,
      startY: 35,
    });

    doc.save(`ProgressReport_Sem${semester}.pdf`);
  };

  const computeTotal = (m) => {
    const i1 = m.internal1 || 0;
    const i2 = m.internal2 || 0;
    const model = m.model || 0;
    const assignment = (m.assignment1 ?? 0) + (m.assignment2 ?? 0);
    return i1 + i2 + model + assignment;
  };

  const handleWeaknessAssessment = (studentId, subjectId, subjectName, code, level) => {
    navigate('/student/weakness-assessment', {
      state: { studentId, subjectId, subjectName, code, level, examType: 'assessment' },
    });
  };

  const handleLevelImprovement = (studentId, subjectId, subjectName, code, level) => {
    navigate('/student/level-assessment', {
      state: { studentId, subjectId, subjectName, code, level, examType: 'level-improvement' },
    });
  };

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-900 to-purple-900 text-white rounded-xl shadow-xl">
      <h2 className="text-3xl font-bold mb-6 text-indigo-100 tracking-wide">📊 Progress Report</h2>

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <label className="text-sm font-medium">Select Semester:</label>
        <select
          value={semester}
          onChange={e => setSemester(parseInt(e.target.value))}
          className="p-2 rounded bg-indigo-600 text-white border border-indigo-400 focus:outline-none hover:bg-indigo-700 transition"
        >
          {[1, 2, 3, 4].map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-indigo-800 shadow-lg mb-8">
        <table className="w-full text-sm text-left text-white">
          <thead className="bg-indigo-800 text-indigo-200 uppercase text-sm tracking-wide">
            <tr>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Internal 1</th>
              <th className="px-4 py-3">Internal 2</th>
              <th className="px-4 py-3">Model</th>
              <th className="px-4 py-3">Assignment 1</th>
              <th className="px-4 py-3">Assignment 2</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Predicted</th>
              <th className="px-4 py-3">Level</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map(sub => {
              const mark = marks.find(m => m.subjectId === sub._id);
              return (
                <tr key={sub._id} className="border-t border-indigo-700 hover:bg-indigo-800/30 transition">
                  <td className="px-4 py-3">{sub.name}</td>
                  {mark ? (
                    <>
                      <td className="px-4 py-3">{mark.internal1}</td>
                      <td className="px-4 py-3">{mark.internal2}</td>
                      <td className="px-4 py-3">{mark.model}</td>
                      <td className="px-4 py-3">{mark.assignment1}</td>
                      <td className="px-4 py-3">{mark.assignment2}</td>
                      <td className="px-4 py-3">{computeTotal(mark).toFixed(2)}</td>
                      <td className="px-4 py-3">{mark.predictedFinal?.toFixed(2) ?? 'N/A'}</td>
                      <td className="px-4 py-3">{mark.level ?? 'N/A'}</td>
                     <td className="px-4 py-3 space-y-2">
  <button
    onClick={() => handleWeaknessAssessment(studentId, sub._id, sub.name, mark.code, mark.level)}
    className="w-full text-xs font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-700 hover:to-indigo-600 px-3 py-1.5 rounded-md transition duration-200 shadow"
  >
    🔍 Assess
  </button>
  <button
    onClick={() => handleLevelImprovement(studentId, sub._id, sub.name, mark.code, mark.level)}
    className="w-full text-xs font-medium text-black bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 hover:from-yellow-400 hover:to-yellow-600 px-3 py-1.5 rounded-md transition duration-200 shadow"
  >
    ⚡ Improve
  </button>
</td>

                    </>
                  ) : (
                    <td colSpan="9" className="text-center text-indigo-200 py-3 italic">
                      Awaiting mark entry...
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mb-8">
        <button
          onClick={downloadPDF}
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded shadow transition"
        >
          📥 Download PDF
        </button>
      </div>

      <MarksChart marks={marks} subjects={subjects} />
    </div>
  );
}
