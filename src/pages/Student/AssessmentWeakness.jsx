// src/pages/student/Assessment.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaClock } from 'react-icons/fa';

export default function Assessment() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 mins

  const navigate = useNavigate();
  const location = useLocation();
  const { studentId, subjectId, code, examType, level, subjectName } = location.state || {};

  useEffect(() => {
    if (!subjectId || !code || !examType) return;

    axios
      .get(`http://localhost:5000/api/student/start-assessment`, {
        params: { subjectId, code, examType, level },
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      .then((res) => {
        setQuestions(res.data.questions);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load questions');
        setLoading(false);
      });
  }, [subjectId, code, examType, level]);

  useEffect(() => {
    if (loading) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading]);

  const handleSelect = (qid, option) => {
    setAnswers((prev) => ({ ...prev, [qid]: option }));
  };

  const handleSubmit = async () => {
    try {
      const { data } = await axios.post(
        'http://localhost:5000/api/student/submit-assessment',
        {
          studentId,
          subjectId,
          code,
          examType,
          level,
          answers,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );

      navigate('/student/assessment-result', {
        state: {
          result: data,
          subjectName,
          examType,
          code,
          level,
        },
      });
    } catch (err) {
      alert('Failed to submit assessment');
    }
  };

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (loading) return <p className="p-6 text-white">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 p-6 text-white pb-20">
      {/* Sticky Timer */}
      <div className="fixed top-5 right-5 z-50 bg-white text-indigo-900 font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-indigo-400">
        <FaClock />
        {formatTime(timeLeft)}
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        <h2 className="text-3xl font-bold text-center mb-6">
          {examType === 'assessment' ? '🧠 Weakness Assessment' : '⚡ Level Improvement'} –{' '}
          {subjectName}
        </h2>

        {questions.map((q, idx) => (
          <div
            key={q._id}
            className="bg-white/10 border border-white/20 backdrop-blur-md rounded-xl p-6 shadow hover:shadow-purple-400/30 transition"
          >
            <p className="text-lg font-semibold mb-4">
              {idx + 1}. {q.questionText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {q.options.map((opt, i) => {
                const isSelected = answers[q._id] === opt;
                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(q._id, opt)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 border ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-300'
                        : 'bg-white/5 hover:bg-indigo-800 border-white/20 text-white'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center mt-10">
          <button
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 text-lg rounded-lg font-semibold shadow-lg transition"
          >
            ✅ Submit Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
