# DocxPreview Pro

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.1-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A modern, elegant DOCX file upload and preview solution built with Next.js 15 and React 19**

[English](#english) | [简体中文](#简体中文)

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Usage](#usage) • [Contributing](#contributing)

</div>

---

## 简体中文

> 一个基于 Next.js 15 和 React 19 构建的现代化、优雅的 DOCX 文件上传与预览解决方案

### ✨ 特性

- **🎨 现代化 UI 设计** - 渐变背景、流畅动画、响应式布局
- **📄 拖拽上传** - 支持拖拽或点击上传 DOCX 文件
- **⚡ 实时预览** - 使用 Mammoth.js 将 DOCX 转换为 HTML 实时预览
- **🔒 类型安全** - 完整的 TypeScript 支持
- **📱 移动端友好** - 完美适配各种设备尺寸
- **⚙️ 零配置** - 开箱即用，无需复杂配置
- **🎯 错误处理** - 友好的错误提示和加载状态

### 📸 预览

```
┌─────────────────────────────────────┐
│                                     │
│          📄 上传 DOCX 文件           │
│                                     │
│    拖拽文件到这里，或点击选择文件     │
│                                     │
│          [ 选择文件 ]               │
│                                     │
│        仅支持 .docx 格式            │
│                                     │
└─────────────────────────────────────┘
```

### 🚀 快速开始

#### 安装依赖

```bash
npm install
```

#### 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看效果。

#### 构建生产版本

```bash
npm run build
npm start
```

### 📦 项目结构

```
docx-upload-app/
├── app/
│   ├── globals.css          # 全局样式
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 主页面
├── components/
│   ├── DocxPreview.tsx      # DOCX 预览组件
│   └── FileUpload.tsx       # 文件上传组件
├── public/                  # 静态资源
├── package.json
├── tsconfig.json
└── next.config.js
```

### 💡 使用示例

```tsx
import FileUpload from '@/components/FileUpload';

export default function Home() {
  return <FileUpload />;
}
```

### 🔧 技术栈

- **框架**: [Next.js 15](https://nextjs.org/) - React 框架
- **UI**: [React 19](https://react.dev/) - 用户界面库
- **语言**: [TypeScript](https://www.typescriptlang.org/) - 类型安全
- **文档解析**: [Mammoth.js](https://github.com/mwilliamson/mammoth.js) - DOCX 转 HTML
- **样式**: CSS3 + 渐变背景 + 流畅动画

### 📝 API 文档

#### FileUpload 组件

主文件上传组件，包含拖拽和点击上传功能。

**Props**: 无

**功能**:
- 拖拽上传
- 点击选择文件
- 文件大小显示
- 重新上传

#### DocxPreview 组件

DOCX 文件预览组件。

**Props**:
```typescript
interface DocxPreviewProps {
  file: File;  // 要预览的 DOCX 文件
}
```

### 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 📄 许可证

本项目采用 [MIT](LICENSE) 许可证。

### 🙏 致谢

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Mammoth.js](https://github.com/mwilliamson/mammoth.js)

---

## English

> A modern, elegant DOCX file upload and preview solution built with Next.js 15 and React 19

### ✨ Features

- **🎨 Modern UI Design** - Gradient backgrounds, smooth animations, responsive layout
- **📄 Drag & Drop Upload** - Upload DOCX files via drag-and-drop or click
- **⚡ Real-time Preview** - Convert DOCX to HTML using Mammoth.js for instant preview
- **🔒 Type-Safe** - Full TypeScript support
- **📱 Mobile Friendly** - Perfect adaptation to all device sizes
- **⚙️ Zero Configuration** - Ready to use out of the box
- **🎯 Error Handling** - Friendly error messages and loading states

### 🚀 Quick Start

#### Install Dependencies

```bash
npm install
```

#### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

#### Build for Production

```bash
npm run build
npm start
```

### 📦 Project Structure

```
docx-upload-app/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── DocxPreview.tsx      # DOCX preview component
│   └── FileUpload.tsx       # File upload component
├── public/                  # Static assets
├── package.json
├── tsconfig.json
└── next.config.js
```

### 💡 Usage Example

```tsx
import FileUpload from '@/components/FileUpload';

export default function Home() {
  return <FileUpload />;
}
```

### 🔧 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) - React framework
- **UI**: [React 19](https://react.dev/) - User interface library
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type safety
- **Document Parsing**: [Mammoth.js](https://github.com/mwilliamson/mammoth.js) - DOCX to HTML converter
- **Styling**: CSS3 + Gradient backgrounds + Smooth animations

### 📝 API Documentation

#### FileUpload Component

Main file upload component with drag-and-drop and click-to-upload functionality.

**Props**: None

**Features**:
- Drag and drop upload
- Click to select file
- File size display
- Re-upload functionality

#### DocxPreview Component

DOCX file preview component.

**Props**:
```typescript
interface DocxPreviewProps {
  file: File;  // DOCX file to preview
}
```

### 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 📄 License

This project is licensed under the [MIT](LICENSE) License.

### 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Mammoth.js](https://github.com/mwilliamson/mammoth.js)

---

<div align="center">

**Made with ❤️ by the open source community**

[⬆ Back to Top](#docxpreview-pro)

</div>
