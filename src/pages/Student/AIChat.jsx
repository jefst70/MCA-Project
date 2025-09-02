import { useState } from 'react';
import { FaRobot, FaPaperPlane } from 'react-icons/fa';

export default function AIChat() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setResponse('');
    try {
      const res = await fetch('http://localhost:5000/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: question }),
      });

      const data = await res.json();
      setResponse(data.text);
    } catch (err) {
      setResponse('❌ Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-indigo-900 to-purple-900 p-6 text-white flex justify-center items-start overflow-y-auto">
      <div className="w-full max-w-3xl bg-[#2c2d50] shadow-lg rounded-2xl p-6 space-y-6 border border-indigo-800">
        {/* Header */}
        <div className="flex items-center gap-3 text-indigo-300">
          <FaRobot className="text-2xl" />
          <h2 className="text-xl font-semibold tracking-wide">
            Ask AI Assistant
          </h2>
        </div>

        {/* Question Input */}
        <div className="flex flex-col gap-2">
          <textarea
            rows={4}
            placeholder="Ask me anything related to studies, tech, or career..."
            className="w-full p-4 bg-[#383b66] border border-indigo-500 rounded-lg resize-none text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="self-end bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium px-6 py-2 rounded-lg shadow-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaPaperPlane />
            {loading ? 'Thinking...' : 'Ask'}
          </button>
        </div>

        {/* AI Response */}
        <div className="mt-4 bg-[#1f203a] p-5 rounded-lg shadow-inner border border-indigo-700">
          <h3 className="text-indigo-300 font-semibold mb-2">AI Response:</h3>
          {loading ? (
            <p className="animate-pulse text-gray-400">🤖 Typing...</p>
          ) : response ? (
            <p className="text-gray-100 whitespace-pre-wrap leading-relaxed">{response}</p>
          ) : (
            <p className="text-gray-500">Your response will appear here...</p>
          )}
        </div>
      </div>
    </div>
  );
}
