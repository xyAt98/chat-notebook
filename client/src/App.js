import React, { useState } from 'react';
import './App.css';
import KnowledgeWindow from './components/KnowledgeWindow';
import ChartWindow from './components/ChartWindow';

function App() {
  const [selectedKnowledge, setSelectedKnowledge] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isKnowledgeWindowCollapsed, setIsKnowledgeWindowCollapsed] = useState(false);

  const handleKnowledgeSelect = (knowledge) => {
    setSelectedKnowledge(knowledge);
  };

  const handleSendMessage = async (message) => {
    const userMessage = {
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          knowledgeId: selectedKnowledge?.id
        })
      });

      const data = await response.json();
      
      const assistantMessage = {
        text: data.response,
        sender: 'assistant',
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        text: '抱歉，发送消息时出现错误。',
        sender: 'assistant',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const toggleKnowledgeWindow = () => {
    setIsKnowledgeWindowCollapsed(!isKnowledgeWindowCollapsed);
  };

  return (
    <div className="App">
      <KnowledgeWindow 
        onSelect={handleKnowledgeSelect} 
        isCollapsed={isKnowledgeWindowCollapsed}
        onToggle={toggleKnowledgeWindow}
      />
      <ChartWindow 
        messages={messages}
        onSendMessage={handleSendMessage}
        selectedKnowledge={selectedKnowledge}
        isExpanded={isKnowledgeWindowCollapsed}
      />
    </div>
  );
}

export default App;