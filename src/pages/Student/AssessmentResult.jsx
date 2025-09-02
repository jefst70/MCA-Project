// src/pages/student/AssessmentResult.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

export default function AssessmentResult() {
  const { state } = useLocation();
  const { result, subjectName, examType, code, level } = state || {};
  const [tips, setTips] = useState(result?.tips || {});
  const [loadingTips, setLoadingTips] = useState(false);
  const [tipError, setTipError] = useState('');

  if (!result)
    return <p className="p-6 text-red-400 text-center">No result data found.</p>;

  const newLevel =
    result.newLevel ??
    (examType === 'level-improvement' && result.passed
      ? Math.max(1, (level || 2) - 1)
      : null);

  const fetchTips = async () => {
    setLoadingTips(true);
    setTipError('');
    try {
      const { data } = await axios.post(
        'http://localhost:5000/api/student/generate-tips',
        {
          code,
          level,
          weakTopics: result.weakTopics.map((w) => w.topic),
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setTips(data.tips || {});
    } catch (err) {
      setTipError('Failed to fetch tips.');
    } finally {
      setLoadingTips(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 p-6 text-white">
      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-center border-b border-indigo-500 pb-4">
          {examType === 'assessment' ? 'Weakness Assessment' : 'Level Improvement'} Result – {subjectName}
        </h2>

        {/* ✅ Summary */}
        <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 shadow">
          <p className="text-lg">
            <span className="font-semibold text-indigo-300">Status:</span>{' '}
            <span className={result.passed ? 'text-green-400' : 'text-red-400'}>
              {result.passed ? '✅ Passed' : '❌ Failed'}
            </span>
          </p>
          <p className="mt-2">📚 Topics Attempted: {result.attemptedTopics.length}</p>
          {newLevel && (
            <p className="mt-1 text-green-400">🎉 Promoted to <strong>Level {newLevel}</strong></p>
          )}
        </div>

        {/* ✅ Topic-wise scores */}
        <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 shadow">
          <h3 className="text-xl font-semibold mb-3 text-indigo-300">📊 Topic-wise Performance</h3>
          {result.attemptedTopics.map((t, idx) => (
            <p key={idx} className="text-white">
              <strong>{t.topic}</strong>: {t.score}/{t.total} ({t.scorePercent.toFixed(2)}%)
            </p>
          ))}
        </div>

        {/* ✅ Weak topics */}
        {examType === 'assessment' && !result.passed && (
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 shadow">
            <h3 className="text-xl font-semibold text-red-400 mb-3">⚠️ Weak Topics Identified</h3>
            {result.weakTopics.map((w, idx) => (
              <div key={idx} className="bg-white/5 rounded p-3 mb-2">
                <p className="text-white">
                  🔸 <strong>{w.topic}</strong> – Level {w.level}
                </p>
              </div>
            ))}

            {/* Generate Tips Button */}
            {Object.keys(tips || {}).length === 0 && (
              <button
                onClick={fetchTips}
                disabled={loadingTips}
                className="mt-4 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition disabled:opacity-50"
              >
                {loadingTips ? 'Generating…' : '💡 Generate Personalized Tips'}
              </button>
            )}
            {tipError && <p className="text-red-400 mt-2">{tipError}</p>}
          </div>
        )}

        {/* ✅ Tips */}
        {tips && Object.keys(tips).length > 0 && (
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 shadow">
            <h3 className="text-xl font-semibold text-blue-300 mb-4">🎯 Personalized Study Tips</h3>
            {Object.entries(tips).map(([topic, tipObj], idx) => (
              <div key={idx} className="bg-white/5 p-4 rounded mb-3">
                <p className="text-white font-semibold mb-1">📌 {topic}</p>
                {tipObj.tip && <p className="text-white italic mb-2">💡 {tipObj.tip}</p>}

                {/* Videos */}
                {Array.isArray(tipObj.videos) && tipObj.videos.length > 0 && (
                  <ul className="list-disc ml-6 text-indigo-200 mb-2">
                    {tipObj.videos.map((v, i) => (
                      <li key={i}>
                        <a href={v} target="_blank" rel="noreferrer" className="underline">
                          Video {i + 1}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Book */}
                {tipObj.book && (
                  <p className="text-indigo-300 text-sm mt-1">
                    📘 <strong>{tipObj.book.title}</strong> (ISBN: {tipObj.book.isbn})
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
