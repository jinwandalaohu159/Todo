# 待办事项清单

一个功能强大的待办事项管理应用，支持日期范围、优先级、多视图等功能。

## 特性

- 📅 **日期范围待办** - 支持跨天任务
- 🎯 **优先级管理** - 紧急、重要、普通三个级别
- 📊 **日历视图** - 直观的日历展示
- 🎨 **主题切换** - 明亮/暗黑模式
- 💾 **本地存储** - 数据保存在本地，无需云端
- 🌐 **Web 应用** - 浏览器直接访问，体积小巧

## 快速开始

### 开发模式

```bash
# 启动开发服务器（前端 + 后端）
npm run dev

# 前端: http://localhost:5173
# 后端 API: http://localhost:3001
```

### 生产部署

```bash
# 1. 构建前端
npm run build

# 2. 设置生产环境变量
set NODE_ENV=production

# 3. 启动服务器（同时服务前端和 API）
npm run server

# 访问: http://localhost:3001
```

## 项目结构

```
todo-app/
├── src/              # React 前端代码
│   ├── components/   # UI 组件
│   ├── contexts/     # React Context
│   ├── hooks/        # 自定义 Hooks
│   ├── types/        # TypeScript 类型
│   └── utils/        # 工具函数
├── server.js         # Express 后端服务器
├── data/             # 数据存储目录
└── dist/             # 构建输出
```

## 技术栈

- **前端**: React 19 + TypeScript + Vite
- **后端**: Express.js
- **样式**: CSS Variables + 自定义主题系统

## 对比 Electron 版本

| 指标 | Electron 版本 | Web 版本 |
|------|--------------|---------|
| 应用体积 | ~347 MB | ~0.24 MB |
| 启动方式 | 双击 exe | 浏览器打开 |
| 跨平台 | 需分别打包 | 浏览器通用 |
| 更新部署 | 重新下载打包 | 刷新网页即可 |

## API 端点

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/todos` | GET | 获取所有待办事项 |
| `/api/todos` | POST | 保存待办事项 |
| `/api/health` | GET | 健康检查 |

## 数据存储

数据存储在 `data/todos.json` 文件中，格式如下：

```json
{
  "todos": [
    {
      "id": "uuid",
      "title": "任务标题",
      "description": "详细描述",
      "startDate": "2026-01-01",
      "endDate": "2026-01-03",
      "priority": "urgent",
      "completed": false
    }
  ],
  "metadata": {
    "version": "1.0.0",
    "lastUpdated": "2026-01-01T00:00:00.000Z"
  }
}
```

## 开发说明

### Vite 代理配置

开发时，Vite 将 `/api` 请求代理到 Express 服务器（端口 3001），避免 CORS 问题。

### 生产环境

生产模式下，Express 服务器同时服务：
- 静态文件（从 `dist/` 目录）
- API 端点（`/api/*`）

所有非 API 请求都会重定向到 `index.html`（SPA 路由）。

## License

MIT
