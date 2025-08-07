import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL.replace(/\/api.*/, '');

const Chat = () => {
  const { id: chatId } = useParams();
  const user = useSelector(state => state.user.user);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [recipientId, setRecipientId] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchRequest = async () => {
      // Fetch transfer request to get owner id
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/transfer-requests/${chatId}`);
      const data = await res.json();
      setRecipientId(data.user?._id || data.user || '');
    };
    fetchRequest();
  }, [chatId]);

  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ['websocket'] });
    setSocket(s);
    s.emit('join', { chatId });
    s.emit('joinUser', user._id);
    s.on('message', msg => {
      setMessages(prev => [...prev, msg]);
    });
    s.on('notification', notif => {
      if (notif.chatId === chatId) return;
      alert('New message: ' + notif.text);
    });
    setLoading(false);
    return () => s.disconnect();
  }, [chatId, user._id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = e => {
    e.preventDefault();
    if (!input.trim() || !socket || !recipientId) return;
    const msg = { chatId, from: user._id, to: recipientId, text: input };
    socket.emit('message', msg);
    setMessages(prev => [...prev, { ...msg, from: user._id }]);
    setInput('');
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg mt-8 flex flex-col h-[70vh]">
      <h2 className="text-xl font-bold mb-4 text-blue-700">Chat with Request Owner</h2>
      <div className="flex-1 overflow-y-auto mb-4 space-y-2">
        {loading ? (
          <div className="text-gray-500">Loading chat...</div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.from === user._id ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-4 py-2 rounded-lg ${msg.from === user._id ? 'bg-blue-100 text-blue-800' : 'bg-gray-200 text-gray-700'}`}>{msg.text}</div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition cursor-pointer">Send</button>
      </form>
    </div>
  );
};

export default Chat;
