# 部署说明

本站基于 VitePress，部署在 Cloudflare Pages。

## 自动部署流程

```
git push GitHub main 分支
  ↓
Cloudflare Pages 检测到变更
  ↓
拉取最新代码
  ↓
执行 npm run docs:build（VitePress 构建）
  ↓
输出 .vitepress/dist/ 到全球 CDN
  ↓
www.aidiyu.com 生效
```

整个过程约 30 秒。

## 域名跳转

- `www.aidiyu.com` → 文档站（CNAME 到 aidiyu-docs.pages.dev）
- `aidiyu.com` → 301 → `www.aidiyu.com`（通过 Cloudflare _redirects 实现）

## 构建配置

Cloudflare Pages 构建设置：

| 字段 | 值 |
|------|-----|
| 框架预设 | VitePress |
| 构建命令 | `npm run docs:build` |
| 输出目录 | `.vitepress/dist` |
| Node.js | 22 |

## 本地预览

```bash
git clone https://github.com/jianghu88/aidiyu-docs.git
cd aidiyu-docs
npm install
npm run docs:dev
```

浏览器打开 `http://localhost:5173` 即可预览。
