const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs-extra');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

const knowledgeData = [
  {
    id: 1,
    title: 'JavaScript 基础',
    description: 'JavaScript 的基本语法和概念',
    content: `JavaScript 是一种轻量级的编程语言，主要用于网页开发。

主要特点：
- 动态类型语言
- 基于原型的面向对象
- 函数式编程支持
- 事件驱动

基本语法：
- 变量声明：let, const, var
- 数据类型：string, number, boolean, object, array
- 控制流：if/else, for, while, switch
- 函数：function 声明，箭头函数

DOM 操作：
- getElementById, querySelector
- addEventListener, onclick
- innerHTML, textContent`
  },
  {
    id: 2,
    title: 'React 框架',
    description: 'React 组件和状态管理',
    content: `React 是一个用于构建用户界面的 JavaScript 库。

核心概念：
- 组件：可复用的 UI 单元
- Props：组件间数据传递
- State：组件内部状态
- Hooks：函数组件的状态管理

主要 Hooks：
- useState: 状态管理
- useEffect: 副作用处理
- useContext: 上下文
- useReducer: 复杂状态管理

组件生命周期：
- 挂载：组件创建和插入 DOM
- 更新：props 或 state 变化
- 卸载：组件从 DOM 移除`
  },
  {
    id: 3,
    title: 'Node.js 后端',
    description: 'Node.js 服务器端开发',
    content: `Node.js 是基于 Chrome V8 引擎的 JavaScript 运行环境。

特点：
- 单线程事件循环
- 非阻塞 I/O
- 模块化系统
- NPM 包管理

核心模块：
- fs: 文件系统操作
- http: HTTP 服务器
- path: 路径处理
- events: 事件处理

框架选择：
- Express: 轻量级 Web 框架
- Koa: 现代 Web 框架
- NestJS: 企业级框架`
  },
  {
    id: 4,
    title: '数据库设计',
    description: '关系型数据库设计原则',
    content: `数据库设计是应用程序开发的重要组成部分。

设计原则：
- 数据完整性
- 性能优化
- 可扩展性
- 安全性

关系型数据库概念：
- 表（Table）
- 主键（Primary Key）
- 外键（Foreign Key）
- 索引（Index）
- 规范化（Normalization）

常见数据库：
- MySQL
- PostgreSQL
- SQLite
- SQL Server

查询优化：
- 索引策略
- 查询计划分析
- 连接优化`
  }
];

app.get('/api/knowledge', (req, res) => {
  res.json(knowledgeData);
});

app.post('/api/knowledge', (req, res) => {
  try {
    const { title, description, content } = req.body;
    
    if (!title || !description) {
      return res.status(400).json({ error: '标题和描述是必填项' });
    }
    
    const newKnowledge = {
      id: Math.max(...knowledgeData.map(k => k.id)) + 1,
      title,
      description,
      content: content || '暂无详细内容'
    };
    
    knowledgeData.push(newKnowledge);
    
    res.status(201).json(newKnowledge);
  } catch (error) {
    console.error('Error adding knowledge:', error);
    res.status(500).json({ error: '添加知识失败' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, knowledgeId } = req.body;
    
    let response = '';
    
    if (knowledgeId) {
      const knowledge = knowledgeData.find(k => k.id === knowledgeId);
      if (knowledge) {
        response = generateResponseWithContext(message, knowledge);
      } else {
        response = generateGeneralResponse(message);
      }
    } else {
      response = generateGeneralResponse(message);
    }
    
    res.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

function generateResponseWithContext(message, knowledge) {
  const messageLower = message.toLowerCase();
  
  if (messageLower.includes('什么是') || messageLower.includes('介绍')) {
    return `${knowledge.title}的相关信息：

${knowledge.content}

如果您想了解更多具体内容，请告诉我您感兴趣的方面。`;
  }
  
  if (messageLower.includes('例子') || messageLower.includes('示例')) {
    return `关于${knowledge.title}的示例：

基于${knowledge.title}的特点，这里有一些实际应用场景：

1. 学习基础概念
2. 实践编程技能
3. 解决实际问题
4. 构建完整项目

您想要了解哪个方面的具体例子吗？`;
  }
  
  if (messageLower.includes('怎么') || messageLower.includes('如何')) {
    return `关于如何学习和使用${knowledge.title}：

建议的学习路径：
1. 理解基本概念和原理
2. 学习语法和 API
3. 动手实践项目
4. 解决实际问题
5. 持续学习和改进

您现在处于哪个学习阶段？我可以给出更具体的建议。`;
  }
  
  return `我理解您想了解关于${knowledge.title}的问题：${message}

基于${knowledge.title}的知识，我建议：

${knowledge.content}

请告诉我您还想了解什么具体内容？`;
}

function generateGeneralResponse(message) {
  const messageLower = message.toLowerCase();
  
  if (messageLower.includes('你好') || messageLower.includes('hi') || messageLower.includes('hello')) {
    return '你好！我是一个知识库助手。请从左侧选择一个知识库主题，然后我可以帮助您回答相关问题。';
  }
  
  if (messageLower.includes('帮助') || messageLower.includes('怎么用')) {
    return '使用说明：\n1. 从左侧选择一个知识库主题\n2. 在聊天框中输入您的问题\n3. 我会基于选定的知识库回答您的问题\n\n目前可用的知识库包括：JavaScript基础、React框架、Node.js后端、数据库设计。';
  }
  
  if (messageLower.includes('知识库') || messageLower.includes('主题')) {
    return '目前可用的知识库主题：\n\n1. JavaScript基础 - 基本语法和概念\n2. React框架 - 组件和状态管理\n3. Node.js后端 - 服务器端开发\n4. 数据库设计 - 关系型数据库设计\n\n请选择一个主题开始聊天！';
  }
  
  return '我理解您的问题。为了给您更准确的回答，请先从左侧选择一个相关的知识库主题，然后再次提问。这样我就能基于特定领域的知识来帮助您了。';
}

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});