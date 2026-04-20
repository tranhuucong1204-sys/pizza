'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import './ChatBox.css';

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, status, sendMessage } = useChat({
    api: '/api/chat',
    onError: (err) => console.error('Chat Error:', err),
  });
  
  useEffect(() => {
    console.log('Chat Status:', status);
    console.log('Messages:', messages);
  }, [status, messages]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    sendMessage({ text: input });
    setInput('');
  };

  const isStreaming = status === 'streaming';

  return (
    <div className="chat-container">
      {!isOpen && (
        <button className="chat-toggle" onClick={toggleChat} title="Hỏi Bbang Chef">
          🍕
        </button>
      )}

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>👨‍🍳 Bbang Chef</h3>
            <button className="close-btn" onClick={toggleChat}>×</button>
          </div>

          <div className="messages-list" ref={scrollRef}>
            {messages?.length === 0 && (
              <div className="ai-message message-item">
                Chào bạn! Tôi là Bbang Chef. Bạn muốn order Pizza gì hay cần tôi tư vấn món nào không? 🍕
              </div>
            )}
            {messages?.map((m) => (
              <div
                key={m.id}
                className={`message-item ${m.role === 'user' ? 'user-message' : 'ai-message'}`}
              >
                {m.content || (m.parts && m.parts.map(p => p.type === 'text' ? p.text : '').join(''))}
              </div>
            ))}
            
            {(status === 'submitted' || status === 'streaming') && messages[messages.length - 1]?.role === 'user' && (
               <div className="ai-message message-item">
                 <div className="typing-indicator">...</div>
               </div>
            )}

            {status === 'error' && (
              <div className="error-message message-item">
                ⚠️ Xin lỗi, Bbang Chef gặp lỗi kết nối. Vui lòng thử lại.
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="chat-input-form">
            <input
              className="chat-input"
              value={input}
              placeholder="Hỏi bất kỳ điều gì..."
              onChange={handleInputChange}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={!input.trim() || isStreaming}
            >
              Gửi
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
