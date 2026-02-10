# 技术栈说明 / Tech Stack Explanation

## Almostnode 说明

**本项目未使用 almostnode** / **This project does not use almostnode**

### 原因 Reason:

almostnode 是一个在线的 Next.js 开发环境（如 StackBlitz、Replit 等），但本项目采用了标准的本地开发方式：

almostnode is an online Next.js development environment (like StackBlitz, Replit, etc.), but this project uses standard local development:

### 技术栈 Tech Stack

| 技术 Technology | 版本 Version | 用途 Purpose |
|----------------|-------------|-------------|
| **Next.js** | 15.1.3 | React 框架 / React Framework |
| **React** | 19.0.0 | UI 库 / UI Library |
| **TypeScript** | 5.x | 类型安全 / Type Safety |
| **Mammoth.js** | 1.8.0 | DOCX 转 HTML / DOCX to HTML |
| **CSS3** | - | 样式 / Styling |

### 为什么不使用 almostnode？ Why not use almostnode?

1. **本地优先** - 采用标准的本地开发环境，便于调试和版本控制
   **Local First** - Standard local development environment for better debugging and version control

2. **生产就绪** - 可以直接部署到 Vercel、Netlify 等平台
   **Production Ready** - Can be directly deployed to Vercel, Netlify, etc.

3. **灵活性** - 不依赖在线环境，可以在任何地方开发
   **Flexibility** - Not dependent on online environment, can develop anywhere

4. **性能** - 本地开发更快，无需网络延迟
   **Performance** - Faster local development, no network latency

### 在 almostnode 中使用 Using in almostnode

如果你想将此项目在 almostnode 或类似环境中运行：

If you want to run this project in almostnode or similar environments:

```bash
# 1. Fork 或克隆仓库 / Fork or clone repository
git clone https://github.com/outhsics/docx-preview-pro.git

# 2. 安装依赖 / Install dependencies
npm install

# 3. 启动开发服务器 / Start dev server
npm run dev
```

### 部署 Deployment

本项目可以部署到任何支持 Next.js 的平台：

This project can be deployed to any Next.js-compatible platform:

- **Vercel** (推荐 / Recommended): `vercel deploy`
- **Netlify**: 连接 GitHub 仓库自动部署 / Connect GitHub repo for auto-deploy
- **Railway**: 直接导入仓库 / Import repository directly
- **自托管**: `npm run build && npm start` / Self-hosted: `npm run build && npm start`

---

## 项目亮点 Project Highlights

✨ **现代化技术栈** - Next.js 15 + React 19 + TypeScript
**Modern Tech Stack** - Next.js 15 + React 19 + TypeScript

🎨 **优雅的 UI 设计** - 渐变背景 + 流畅动画
**Elegant UI Design** - Gradient backgrounds + smooth animations

📄 **强大的文档处理** - Mammoth.js 实现 DOCX 实时预览
**Powerful Document Processing** - Real-time DOCX preview with Mammoth.js

🔒 **类型安全** - 完整的 TypeScript 支持
**Type Safety** - Full TypeScript support

📱 **响应式设计** - 完美适配移动端
**Responsive Design** - Perfect mobile adaptation

---

**快速开始 Quick Start**:

```bash
git clone https://github.com/outhsics/docx-preview-pro.git
cd docx-preview-pro
npm install
npm run dev
```

打开 http://localhost:3000 查看效果 / Open http://localhost:3000 to see the result
