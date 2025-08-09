import React, { useState } from 'react';

function KnowledgeWindow({ onSelect, isCollapsed, onToggle }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newKnowledge, setNewKnowledge] = useState({
    title: '',
    description: '',
    content: ''
  });
  const [knowledgeItems, setKnowledgeItems] = useState([
    {
      id: 1,
      title: 'JavaScript 基础',
      description: 'JavaScript 的基本语法和概念',
      content: 'JavaScript 是一种轻量级的编程语言，主要用于网页开发。'
    },
    {
      id: 2,
      title: 'React 框架',
      description: 'React 组件和状态管理',
      content: 'React 是一个用于构建用户界面的 JavaScript 库。'
    },
    {
      id: 3,
      title: 'Node.js 后端',
      description: 'Node.js 服务器端开发',
      content: 'Node.js 是基于 Chrome V8 引擎的 JavaScript 运行环境。'
    },
    {
      id: 4,
      title: '数据库设计',
      description: '关系型数据库设计原则',
      content: '数据库设计是应用程序开发的重要组成部分。'
    }
  ]);

  const handleAddKnowledge = async () => {
    if (!newKnowledge.title.trim() || !newKnowledge.description.trim()) {
      alert('请填写标题和描述');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/knowledge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newKnowledge)
      });

      if (response.ok) {
        const addedKnowledge = await response.json();
        setKnowledgeItems(prev => [...prev, addedKnowledge]);
        setNewKnowledge({ title: '', description: '', content: '' });
        setShowAddModal(false);
      } else {
        alert('添加知识失败');
      }
    } catch (error) {
      console.error('Error adding knowledge:', error);
      alert('添加知识失败');
    }
  };

  return (
    <div className={`KnowledgeWindow card ${isCollapsed ? 'collapsed' : ''}`}>
      {!isCollapsed && (
        <>
          <div style={{ 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '0 0 20px 0',
            borderBottom: '2px solid #3498db',
            paddingBottom: '10px'
          }}>
            <h2 style={{ 
              margin: 0, 
              color: '#ffffff', 
              fontSize: '24px',
              fontWeight: '600'
            }}>
              知识库
            </h2>
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 12px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                transition: 'background-color 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#2980b9';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#3498db';
              }}
            >
              <span>+</span>
              <span>添加</span>
            </button>
          </div>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '12px',
            height: 'calc(100% - 50px)',
            overflowY: 'auto'
          }}>
            {knowledgeItems.map(item => (
              <div 
                key={item.id} 
                style={{
                  backgroundColor: '#37383B',
                  padding: '16px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: '1px solid #4a4a4a'
                }}
                onClick={() => onSelect(item)}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#4a4a4a';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#37383B';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <h3 style={{ 
                  margin: '0 0 8px 0', 
                  color: '#ffffff',
                  fontSize: '18px',
                  fontWeight: '500'
                }}>
                  {item.title}
                </h3>
                <p style={{ 
                  margin: 0, 
                  color: '#b0b0b0', 
                  fontSize: '14px',
                  lineHeight: '1.4'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
      <button 
        className="toggle-button"
        onClick={onToggle}
        style={{
          display: isCollapsed ? 'block' : 'block'
        }}
      >
        {isCollapsed ? '▶' : '◀'}
      </button>
      
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#22262B',
            padding: '24px',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '500px',
            color: '#ffffff'
          }}>
            <h3 style={{ 
              margin: '0 0 20px 0', 
              color: '#ffffff',
              fontSize: '20px',
              fontWeight: '600'
            }}>
              添加新知识
            </h3>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                color: '#b0b0b0',
                fontSize: '14px'
              }}>
                标题 *
              </label>
              <input
                type="text"
                value={newKnowledge.title}
                onChange={(e) => setNewKnowledge(prev => ({ ...prev, title: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #4a4a4a',
                  borderRadius: '6px',
                  backgroundColor: '#37383B',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
                placeholder="请输入知识标题"
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                color: '#b0b0b0',
                fontSize: '14px'
              }}>
                描述 *
              </label>
              <input
                type="text"
                value={newKnowledge.description}
                onChange={(e) => setNewKnowledge(prev => ({ ...prev, description: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #4a4a4a',
                  borderRadius: '6px',
                  backgroundColor: '#37383B',
                  color: '#ffffff',
                  fontSize: '14px'
                }}
                placeholder="请输入知识描述"
              />
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                color: '#b0b0b0',
                fontSize: '14px'
              }}>
                内容
              </label>
              <textarea
                value={newKnowledge.content}
                onChange={(e) => setNewKnowledge(prev => ({ ...prev, content: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #4a4a4a',
                  borderRadius: '6px',
                  backgroundColor: '#37383B',
                  color: '#ffffff',
                  fontSize: '14px',
                  minHeight: '100px',
                  resize: 'vertical'
                }}
                placeholder="请输入知识内容（可选）"
              />
            </div>
            
            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              justifyContent: 'flex-end' 
            }}>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewKnowledge({ title: '', description: '', content: '' });
                }}
                style={{
                  padding: '10px 20px',
                  border: '1px solid #4a4a4a',
                  borderRadius: '6px',
                  backgroundColor: 'transparent',
                  color: '#b0b0b0',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#4a4a4a';
                  e.target.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#b0b0b0';
                }}
              >
                取消
              </button>
              <button
                onClick={handleAddKnowledge}
                style={{
                  padding: '10px 20px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#2980b9';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#3498db';
                }}
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default KnowledgeWindow;