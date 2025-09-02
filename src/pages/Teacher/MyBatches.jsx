import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyBatches = () => {
  const [teacherName, setTeacherName] = useState('');
  const [batches, setBatches] = useState([]);
  const [isPlacementOfficer, setIsPlacementOfficer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchMyBatches = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/teacher/my-batches', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setTeacherName(data.teacherName);
      setBatches(data.batches);
      setIsPlacementOfficer(data.isPlacementOfficer);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch batch data.');
    } finally {  
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBatches();
  }, []);

  if (loading) return <div className="text-center mt-10 text-blue-600 font-semibold">Loading your batches...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-800 mb-4">Welcome, {teacherName}</h1>
      <h2 className="text-xl font-semibold mb-4">📚 My Batches</h2>

      {batches.length === 0 ? (
        <p className="text-gray-600">You have not been assigned to any subjects yet.</p>
      ) : (
        batches.map(batch => (
          <div
            key={batch._id}
            className="border border-blue-200 p-4 rounded-lg mb-6 bg-white shadow-sm"
          >
            <h3 className="text-lg font-bold text-blue-700">
              {batch.name} - Semester {batch.semester}
            </h3>

            {batch.subjectsBySemester.map(sem => (
              <div key={sem.semester} className="mt-4">
                <h4 className="font-semibold text-gray-700">Subjects (Sem {sem.semester})</h4>
                <ul className="list-disc pl-6">
                  {sem.subjects.map(subject => (
                    <li key={subject._id} className="mt-2">
                      <span className="font-medium text-gray-800">{subject.name}</span>
                      <div className="mt-1 flex flex-wrap gap-2">
                       <button
  onClick={() =>
    navigate(
      `/teacher/study-material/${batch._id}/${sem.semester}/${subject._id}/${encodeURIComponent(subject.name)}`
    )
  }
  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
>
Upload  Study Material
</button>

<button
  onClick={() =>
    navigate(
      `/teacher/create-assignment/${batch._id}/${sem.semester}/${subject._id}/${encodeURIComponent(subject.name)}`
    )
  }
  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
>
  Create Assignment
</button>


                        <button
                          onClick={() =>
                            navigate(`/teacher/assignments/${batch._id}/${sem.semester}/${subject._id}/${encodeURIComponent(subject.name)}`)
                          }
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                        >
                          View Assignments
                        </button>
                        <button
                          onClick={() =>
                            navigate(`/teacher/internal-marks/${batch._id}/${sem.semester}/${subject._id}?code=${encodeURIComponent(subject.code)}&name=${encodeURIComponent(subject.name)}`)

                          }
                          className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600"
                        >
                          Upload Internal Marks
                        </button>
                        <button
                        onClick={() =>
                          navigate(`/teacher/view-internal-marks/${batch._id}/${sem.semester}/${subject._id}`)
                        }
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        View Internal Marks
                      </button>

                       
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default MyBatches;
