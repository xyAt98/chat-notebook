import React, { useState, useRef, useEffect } from 'react';

function ChatInterface({ messages, onSendMessage, selectedKnowledge }) {
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (inputMessage.trim() === '' || isLoading) return;
    
    setIsLoading(true);
    await onSendMessage(inputMessage);
    setInputMessage('');
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="main-content">
      <div className="chat-header">
        <h1>
          {selectedKnowledge ? `与 ${selectedKnowledge.title} 聊天` : '选择知识库开始聊天'}
        </h1>
      </div>
      
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            color: '#666', 
            marginTop: '50px' 
          }}>
            <p>欢迎来到聊天知识库！</p>
            <p>请从左侧选择一个知识库开始聊天。</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.sender}`}
            >
              {message.text}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-input">
        <div className="input-container">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={selectedKnowledge ? "输入你的问题..." : "请先选择知识库"}
            disabled={!selectedKnowledge || isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!selectedKnowledge || isLoading || inputMessage.trim() === ''}
          >
            {isLoading ? '发送中...' : '发送'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatInterface;