import { useEffect, useState } from 'react';
import axios from 'axios';

export default function StudyMaterials() {
  const [materialsBySubject, setMaterialsBySubject] = useState({});
  const [studentName, setStudentName] = useState('');
  const [semester, setSemester] = useState('');

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/student/materials', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const grouped = {};
        data.materials.forEach((mat) => {
          if (!grouped[mat.subjectName]) grouped[mat.subjectName] = [];
          grouped[mat.subjectName].push(mat);
        });

        setMaterialsBySubject(grouped);
        setStudentName(data.studentName);
        setSemester(data.semester);
      } catch (err) {
        console.error('Failed to fetch materials', err);
      }
    };

    fetchMaterials();
  }, []);

  return (
    <div className="w-full min-h-full px-6 py-4 text-white bg-transparent">
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-indigo-300">
            📚 Study Materials for {studentName}
          </h1>
          <p className="text-indigo-200 text-lg sm:text-xl mt-2 sm:mt-0">
            🎓 Semester {semester}
          </p>
        </div>

        {Object.keys(materialsBySubject).length === 0 ? (
          <p className="text-purple-200 text-sm">No study materials found.</p>
        ) : (
          Object.entries(materialsBySubject).map(([subjectName, materials]) => (
            <div key={subjectName} className="mb-10">
              <h2 className="text-xl font-semibold text-indigo-300 mb-4 border-b border-indigo-600 pb-1">
                📘 {subjectName}
              </h2>
              <ul className="space-y-4">
                {materials.map((mat) => (
                  <li
                    key={mat._id}
                    className="bg-white/5 hover:bg-white/10 transition rounded-lg px-5 py-4 border border-white/10"
                  >
                    <p className="font-medium text-white mb-1">{mat.title}</p>
                    <a
                      href={mat.fileUrl}
                      download={mat.title || 'material'}
                      className="text-indigo-200 hover:underline text-sm"
                    >
                      📥 Download File
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
