# Contributing to DocxPreview Pro

感谢你有兴趣为 DocxPreview Pro 做贡献！

Thank you for your interest in contributing to DocxPreview Pro!

## 📋 目录 Table of Contents

- [行为准则](#行为准则-code-of-conduct)
- [如何贡献](#如何贡献-how-to-contribute)
- [开发流程](#开发流程-development-workflow)
- [代码规范](#代码规范-coding-standards)
- [提交规范](#提交规范-commit-guidelines)

---

## 行为准则 Code of Conduct

- 尊重所有贡献者
- 建设性的反馈和建议
- 欢迎不同经验水平的开发者

- Respect all contributors
- Constructive feedback and suggestions
- Welcome developers of all experience levels

---

## 如何贡献 How to Contribute

### 报告问题 Reporting Issues

1. 检查 [Issues](../../issues) 是否已存在相似问题
2. 使用 Issue 模板提交新问题
3. 提供详细的复现步骤和环境信息

1. Check [Issues](../../issues) for existing similar issues
2. Submit new issue using issue template
3. Provide detailed reproduction steps and environment info

### 提交代码 Submitting Code

1. **Fork** 仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 **Pull Request**

1. **Fork** the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a **Pull Request**

---

## 开发流程 Development Workflow

### 环境设置 Setup

```bash
# 克隆仓库 Clone repository
git clone https://github.com/your-username/docx-upload-app.git

# 进入目录 Enter directory
cd docx-upload-app

# 安装依赖 Install dependencies
npm install

# 启动开发服务器 Start dev server
npm run dev
```

### 代码风格 Code Style

- 使用 **TypeScript** 编写代码
- 遵循 **ESLint** 规则
- 使用 **Prettier** 格式化代码
- 组件使用 **函数式** 编写

- Write code in **TypeScript**
- Follow **ESLint** rules
- Format code with **Prettier**
- Use **functional** components

---

## 代码规范 Coding Standards

### TypeScript 示例 TypeScript Example

```typescript
'use client';

import React, { useState } from 'react';

interface Props {
  title: string;
}

export default function Component({ title }: Props) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{title}</h1>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
    </div>
  );
}
```

### 组件命名 Component Naming

- 使用 **PascalCase** 命名组件文件
- 组件名应清晰描述其功能

- Use **PascalCase** for component files
- Component names should clearly describe their functionality

---

## 提交规范 Commit Guidelines

### 提交消息格式 Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 类型 Type

- **feat**: 新功能
- **fix**: 修复 bug
- **docs**: 文档更新
- **style**: 代码格式（不影响功能）
- **refactor**: 重构
- **test**: 添加测试
- **chore**: 构建过程或辅助工具变动

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code format (no functional change)
- **refactor**: Code refactoring
- **test**: Adding tests
- **chore**: Build process or auxiliary tool changes

### 示例 Example

```
feat(upload): add drag and drop file upload

- Implement drag and drop functionality
- Add visual feedback during drag
- Support multiple file formats

Closes #123
```

---

## Pull Request 检查清单 Pull Request Checklist

- [ ] 代码通过本地测试
- [ ] 遵循项目代码规范
- [ ] 添加必要的注释和文档
- [ ] 更新 README（如需要）
- [ ] 所有 CI 检查通过

- [ ] Code passes local tests
- [ ] Follows project coding standards
- [ ] Added necessary comments and documentation
- [ ] Updated README (if needed)
- [ ] All CI checks pass

---

## 获取帮助 Getting Help

- 📧 Email: your-email@example.com
- 💬 Discussions: [GitHub Discussions](../../discussions)
- 🐛 Issues: [GitHub Issues](../../issues)

---

**再次感谢你的贡献！**

**Thank you again for your contribution!**
