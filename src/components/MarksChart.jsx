import { useEffect, useState } from 'react';
import {
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';

export default function MarksChart({ marks, subjects }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const chartData = subjects.map((subject) => {
      const mark = marks.find((m) => m.subjectId === subject._id);
      return {
        name: subject.name,
        Internal1: mark?.internal1 || 0,
        Internal2: mark?.internal2 || 0,
        Model: mark?.model || 0,
        Assignments: (mark?.assignment1 || 0) + (mark?.assignment2 || 0),
      };
    });
    setData(chartData);
  }, [marks, subjects]);

  return (
    <div className="mt-12 bg-gradient-to-br from-indigo-900 to-purple-900 text-white rounded-xl shadow-2xl p-6">
      <h2 className="text-xl font-semibold mb-4 text-center text-indigo-200 tracking-wider">
        📊 Performance Overview Chart
      </h2>
      {data.length === 0 ? (
        <p className="text-center text-gray-300">No data available to display chart.</p>
      ) : (
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
              <XAxis dataKey="name" tick={{ fill: '#e0e7ff', fontSize: 12 }} />
              <YAxis tick={{ fill: '#e0e7ff', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e1e2f', borderColor: '#6366f1', borderRadius: 8 }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend wrapperStyle={{ color: 'white', fontSize: 12 }} />
              <Bar dataKey="Internal1" fill="#60a5fa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Internal2" fill="#818cf8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Model" fill="#a78bfa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Assignments" fill="#f472b6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
