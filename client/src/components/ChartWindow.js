import React, { useState, useRef, useEffect } from 'react';

function ChartWindow({ messages, onSendMessage, selectedKnowledge, isExpanded }) {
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
    <div className={`ChartWindow card ${isExpanded ? 'expanded' : ''}`}>
      <div style={{
        backgroundColor: '#3498db',
        color: 'white',
        padding: '16px 24px',
        borderRadius: '8px 8px 0 0',
        margin: '-24px -24px 20px -24px'
      }}>
        <h1 style={{ 
          margin: 0, 
          fontSize: '20px',
          fontWeight: '600'
        }}>
          {selectedKnowledge ? `与 ${selectedKnowledge.title} 聊天` : '选择知识库开始聊天'}
        </h1>
      </div>
      
      <div style={{
        flex: 1,
        overflowY: 'auto',
        backgroundColor: '#37383B',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '16px',
        maxHeight: 'calc(100% - 140px)'
      }}>
        {messages.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            color: '#b0b0b0', 
            marginTop: '50px',
            padding: '20px'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>💬</div>
            <p style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '500' }}>
              欢迎来到聊天知识库！
            </p>
            <p style={{ margin: 0, fontSize: '14px' }}>
              {isExpanded ? '点击左侧 ◀ 按钮展开知识库选择' : '请从左侧选择一个知识库开始聊天。'}
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              style={{
                margin: '12px 0',
                padding: '12px 16px',
                borderRadius: '18px',
                maxWidth: '70%',
                wordWrap: 'break-word',
                lineHeight: '1.4',
                fontSize: '14px'
              }}
              className={message.sender === 'user' ? 'user-message' : 'assistant-message'}
            >
              {message.text}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div style={{
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      }}>
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={selectedKnowledge ? "输入你的问题..." : "请先选择知识库"}
          disabled={!selectedKnowledge || isLoading}
          style={{
            flex: 1,
            padding: '12px 16px',
            border: '2px solid #4a4a4a',
            borderRadius: '25px',
            fontSize: '14px',
            outline: 'none',
            transition: 'border-color 0.3s ease',
            backgroundColor: '#37383B',
            color: '#ffffff'
          }}
          onFocus={(e) => {
            if (selectedKnowledge) {
              e.target.style.borderColor = '#3498db';
            }
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#4a4a4a';
          }}
        />
        <button
          onClick={handleSend}
          disabled={!selectedKnowledge || isLoading || inputMessage.trim() === ''}
          style={{
            padding: '12px 24px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'background-color 0.3s ease',
            minWidth: '80px'
          }}
          onMouseEnter={(e) => {
            if (!e.target.disabled) {
              e.target.style.backgroundColor = '#2980b9';
            }
          }}
          onMouseLeave={(e) => {
            if (!e.target.disabled) {
              e.target.style.backgroundColor = '#3498db';
            }
          }}
        >
          {isLoading ? '发送中...' : '发送'}
        </button>
      </div>
    </div>
  );
}

export default ChartWindow;