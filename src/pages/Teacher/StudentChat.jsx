import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

export default function StudentChat() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const messagesEndRef = useRef(null);

  const token = localStorage.getItem('token');

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/chat/contacts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students', err);
    }
  };

  const fetchMessages = async (student) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/chat/history/${student._id}/student`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
      await axios.post('http://localhost:5000/api/chat/seen', { fromId: student._id }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (err) {
      console.error('Error fetching messages', err);
    }
  };

  const sendMessage = async () => {
    if (!text && !file) return;
    const formData = new FormData();
    formData.append('receiverId', selectedStudent._id);
    formData.append('receiverRole', 'student');
    if (text) formData.append('text', text);
    if (file) formData.append('file', file);

    try {
      await axios.post('http://localhost:5000/api/chat/send', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setText('');
      setFile(null);
      fetchMessages(selectedStudent);
    } catch (err) {
      console.error('Error sending message', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (selectedStudent) {
      fetchMessages(selectedStudent);
    }
  }, [selectedStudent]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-1/4 bg-white border-r p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">📘 Students</h2>
        {students.map((student) => (
          <div
            key={student._id}
            className={`p-2 cursor-pointer rounded hover:bg-blue-100 ${
              selectedStudent?._id === student._id ? 'bg-blue-200 font-semibold' : ''
            }`}
            onClick={() => setSelectedStudent(student)}
          >
            {student.name}
          </div>
        ))}
      </div>

      {/* Chat Section */}
      <div className="flex flex-col w-3/4">
        {/* Chat Header */}
        <div className="bg-white border-b p-4 font-bold text-lg shadow">
          {selectedStudent ? `Chat with ${selectedStudent.name}` : 'Select a student to start chatting'}
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 bg-white">
          {messages.map((msg) => {
            const isTeacher = msg.senderRole === 'teacher';
            return (
              <div
                key={msg._id}
                className={`max-w-xs px-4 py-2 rounded-2xl shadow ${
                  isTeacher
                    ? 'bg-blue-500 text-white self-end ml-auto'
                    : 'bg-gray-200 text-black self-start mr-auto'
                }`}
              >
                {msg.text && <p>{msg.text}</p>}
                {msg.fileUrl && (
                  <a
                    href={`http://localhost:5000${msg.fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline block mt-1 text-blue-100"
                  >
                    📎 View File
                  </a>
                )}
                <div className="text-xs mt-1 text-right">
                  {new Date(msg.timestamp).toLocaleString()}
                  {isTeacher && msg.seen && (
                    <span className="ml-2 text-green-200">✓ Seen</span>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef}></div>
        </div>

        {/* Input */}
        {selectedStudent && (
          <div className="bg-gray-100 p-4 border-t flex gap-2 items-center">
            <input
              type="text"
              className="flex-1 border px-4 py-2 rounded focus:outline-none"
              placeholder="Type a message"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="text-sm"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
