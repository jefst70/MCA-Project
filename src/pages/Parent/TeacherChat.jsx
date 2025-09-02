import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

export default function ParentChat() {
  const [teacherList, setTeacherList] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const messagesEndRef = useRef(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/chat/contacts', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setTeacherList(res.data))
      .catch(err => console.error('Error fetching teachers:', err));
  }, []);

  const fetchMessages = async () => {
    if (!selectedTeacher) return;
    try {
      const res = await axios.get(
        `http://localhost:5000/api/chat/history/${selectedTeacher._id}/teacher`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(res.data);

      await axios.post(
        'http://localhost:5000/api/chat/seen',
        { fromId: selectedTeacher._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  };

  const sendMessage = async () => {
    if (!text && !file) return;

    const formData = new FormData();
    formData.append('receiverId', selectedTeacher._id);
    formData.append('receiverRole', 'teacher');
    if (text) formData.append('text', text);
    if (file) formData.append('file', file);

    try {
      await axios.post('http://localhost:5000/api/chat/send', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      setText('');
      setFile(null);
      fetchMessages();
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  useEffect(() => {
    if (selectedTeacher) fetchMessages();
  }, [selectedTeacher]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex h-[calc(100vh-64px)] bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r overflow-y-auto">
        <div className="p-4 text-xl font-bold border-b bg-indigo-600 text-white">Your Teachers</div>
        {teacherList.map(t => (
          <div
            key={t._id}
            onClick={() => setSelectedTeacher(t)}
            className={`p-3 cursor-pointer transition ${
              selectedTeacher?._id === t._id
                ? 'bg-indigo-100 font-semibold text-indigo-800'
                : 'hover:bg-gray-100'
            }`}
          >
            {t.name}
          </div>
        ))}
      </aside>

      {/* Main Chat Panel */}
      <main className="flex flex-col flex-1">
        {/* Header */}
        <div className="bg-white border-b p-4 text-lg font-medium shadow-sm sticky top-0 z-10">
          {selectedTeacher ? `Chat with ${selectedTeacher.name}` : 'Select a teacher to begin'}
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gradient-to-br from-indigo-50 to-white">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`max-w-sm px-4 py-2 rounded-lg shadow text-sm ${
                msg.senderRole === 'parent'
                  ? 'ml-auto bg-indigo-600 text-white'
                  : 'mr-auto bg-gray-300 text-gray-900'
              }`}
            >
              {msg.text && <p>{msg.text}</p>}
              {msg.fileUrl && (
                <a
                  href={`http://localhost:5000${msg.fileUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-xs mt-1 block"
                >
                  📎 View File
                </a>
              )}
              <div className="text-[10px] mt-1 text-right italic opacity-70">
                {new Date(msg.timestamp).toLocaleString()}
                {msg.senderRole === 'parent' && (
                  <div>{msg.seen ? 'Seen' : 'Delivered'}</div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef}></div>
        </div>

        {/* Input Box - Sticky Bottom */}
        {selectedTeacher && (
          <div className="p-3 border-t bg-white flex items-center gap-2 sticky bottom-0 z-10">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message"
              className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
            />
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="text-sm"
            />
            <button
              onClick={sendMessage}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
            >
              Send
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
