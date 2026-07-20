# 目录结构

```
aidiyu-docs/
├── .vitepress/          # VitePress 配置
│   └── config.ts        # 主配置文件
├── docs/                # 文档源文件（Markdown）
│   ├── index.md         # 首页
│   ├── intro.md         # 介绍
│   ├── getting-started.md
│   ├── guide/           # 指南分类
│   │   ├── what-is-this.md
│   │   ├── how-to-use.md
│   │   └── structure.md
│   └── advanced/        # 进阶分类
│       └── deployment.md
├── package.json
├── package-lock.json
└── .gitignore
```

所有文档都是 `.md` 文件，VitePress 会自动将其编译为 HTML。
