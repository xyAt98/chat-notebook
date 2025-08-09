import React from 'react';

function KnowledgeBase({ onSelect }) {
  const knowledgeItems = [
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

  return (
    <div className="sidebar">
      <h2>知识库</h2>
      {knowledgeItems.map(item => (
        <div 
          key={item.id} 
          className="knowledge-item"
          onClick={() => onSelect(item)}
        >
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default KnowledgeBase;