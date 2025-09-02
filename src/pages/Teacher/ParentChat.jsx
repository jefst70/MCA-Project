import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

export default function TeacherParentChat() {
  const [contacts, setContacts] = useState([]);
  const [selectedParent, setSelectedParent] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const messagesEndRef = useRef(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/chat/parent-contacts', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setContacts(res.data))
      .catch((err) => console.error('❌ Error loading parent contacts:', err));
  }, []);

  const fetchMessages = async (parent) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/chat/history/${parent._id}/parent`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessages(res.data);

      // Mark as seen
      await axios.post(
        'http://localhost:5000/api/chat/seen',
        { fromId: parent._id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    } catch (err) {
      console.error('❌ Error fetching messages:', err);
    }
  };

  const sendMessage = async () => {
    if (!text && !file) return;
    const formData = new FormData();
    formData.append('receiverId', selectedParent._id);
    formData.append('receiverRole', 'parent');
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
      fetchMessages(selectedParent);
    } catch (err) {
      console.error('❌ Error sending message:', err);
    }
  };

  useEffect(() => {
    if (selectedParent) fetchMessages(selectedParent);
  }, [selectedParent]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-1/4 bg-white border-r p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">👨‍👩‍👧 Parents</h2>
        {contacts.map((p) => (
          <div
            key={p._id}
            className={`p-2 cursor-pointer rounded hover:bg-green-100 ${
              selectedParent?._id === p._id ? 'bg-green-200 font-semibold' : ''
            }`}
            onClick={() =>
              setSelectedParent({ _id: p._id, name: `${p.parentName} (Child: ${p.childName})` })
            }
          >
            {p.parentName}{' '}
            <span className="text-sm text-gray-500">({p.childName})</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col w-3/4">
        <div className="bg-white border-b p-4 font-bold text-lg">
          {selectedParent ? `Chat with ${selectedParent.name}` : 'Select a parent to start chatting'}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`max-w-xl px-4 py-2 rounded-lg ${
                msg.senderRole === 'teacher'
                  ? 'bg-green-500 text-white self-end ml-auto'
                  : 'bg-gray-300 text-black'
              }`}
            >
              {msg.text && <p>{msg.text}</p>}
              {msg.fileUrl && (
                <a
                  href={`http://localhost:5000${msg.fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline block mt-1"
                >
                  📎 View File
                </a>
              )}
              <div
                className={`text-xs mt-1 text-right ${
                  msg.senderRole === 'teacher' ? 'text-white' : 'text-gray-600'
                }`}
              >
                {new Date(msg.timestamp).toLocaleString()}
              </div>
              {msg.senderRole === 'teacher' && (
                <div className="text-[10px] text-white italic mt-1 text-right">
                  {msg.seen ? 'Seen' : 'Delivered'}
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef}></div>
        </div>

        {selectedParent && (
          <div className="bg-white p-4 border-t flex gap-2">
            <input
              type="text"
              className="flex-1 border px-4 py-2 rounded"
              placeholder="Type a message"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <button
              onClick={sendMessage}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
