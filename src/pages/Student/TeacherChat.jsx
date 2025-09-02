import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

export default function StudentTeacherChat() {
  const { state } = useLocation();
  const studentId = state?.studentId;
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [file, setFile] = useState(null);
  const [intervalId, setIntervalId] = useState(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/chat/contacts', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => setTeachers(res.data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (!selectedTeacher) return;
    fetchMessages();
    const id = setInterval(fetchMessages, 3000);
    setIntervalId(id);
    return () => clearInterval(id);
  }, [selectedTeacher]);

  const fetchMessages = () => {
    axios.get(`http://localhost:5000/api/chat/history/${selectedTeacher._id}/teacher`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => setMessages(res.data))
      .catch(err => console.error(err));

    axios.post('http://localhost:5000/api/chat/seen', {
      fromId: selectedTeacher._id,
    }, {
      headers: { Authorization: `Bearer ${token}` },
    }).catch(err => console.error('Error marking seen:', err));
  };

  const sendMessage = async () => {
    if (!messageText && !file) return;
    const formData = new FormData();
    formData.append('receiverId', selectedTeacher._id);
    formData.append('receiverRole', 'teacher');
    if (messageText) formData.append('text', messageText);
    if (file) formData.append('file', file);

    await axios.post('http://localhost:5000/api/chat/send', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      },
    });

    setMessageText('');
    setFile(null);
    fetchMessages();
  };

  return (
    <div className="flex h-[calc(100vh-5rem)] overflow-hidden text-white">
      {/* Teacher List */}
      <div className="w-1/4 bg-gradient-to-b from-indigo-950 to-purple-900 p-4 overflow-y-auto border-r border-white/10">
        <h2 className="text-lg font-semibold text-purple-100 mb-4">👨‍🏫 Teachers</h2>
        <div className="space-y-2">
          {teachers.map(t => (
            <div
              key={t._id}
              onClick={() => setSelectedTeacher(t)}
              className={`cursor-pointer p-2 rounded-lg transition duration-200 ${
                selectedTeacher?._id === t._id
                  ? 'bg-indigo-700 text-white'
                  : 'hover:bg-indigo-800 text-white/80'
              }`}
            >
              {t.name}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Section */}
      <div className="w-3/4 flex flex-col bg-gradient-to-br from-[#1a1a2e]/70 to-[#1d1e30]/70 backdrop-blur-md">
        {selectedTeacher ? (
          <>
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-indigo-800 to-purple-700 px-6 py-4 font-bold text-lg shadow border-b border-indigo-600">
              Chat with {selectedTeacher.name}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 scrollbar-hide">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl max-w-sm break-words shadow ${
                    msg.senderRole === 'student'
                      ? 'ml-auto bg-indigo-300 text-indigo-900'
                      : 'mr-auto bg-white text-black'
                  }`}
                >
                  {msg.text && <p>{msg.text}</p>}
                  {msg.fileUrl && (
                    <a
                      href={`http://localhost:5000${msg.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-800 underline"
                    >
                      📎 View File
                    </a>
                  )}
                  <p className="text-xs mt-1 text-right text-gray-700">
                    {new Date(msg.timestamp).toLocaleString()}
                  </p>
                  {msg.senderRole === 'student' && msg.seen && (
                    <p className="text-right text-xs text-green-500">✓ Seen</p>
                  )}
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="bg-[#1b1c2e] border-t border-indigo-700 p-4 flex gap-3 items-center">
              <input
                type="text"
                value={messageText}
                onChange={e => setMessageText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 p-2 rounded-lg bg-white/90 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <label className="cursor-pointer text-white px-3 py-2 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition">
                📎
                <input type="file" onChange={e => setFile(e.target.files[0])} className="hidden" />
              </label>
              <button
                onClick={sendMessage}
                className="px-5 py-2 bg-gradient-to-br from-white via-indigo-100 to-indigo-300 text-indigo-900 font-semibold rounded-lg shadow hover:scale-95 transition"
              >
                ➤ Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-white/50 text-lg">
            Select a teacher to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
