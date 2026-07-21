# 技术栈

这个站本身就是一个技术实践的产物。每一层都是自己搭的。

## 架构总览

```
┌─ 内容 ───────────────────────────┐
│  Markdown 源文件                   │
│  GitHub 仓库 jianghu88/aidiyu-docs │
├─ 构建 ───────────────────────────┤
│  VitePress 静态站点生成器           │
│  Node.js 22 / npm                 │
├─ 托管 ───────────────────────────┤
│  Cloudflare Pages                │
│  全球 CDN 分发                     │
├─ 域名 ───────────────────────────┤
│  www.aidiyu.com（Cloudflare DNS） │
│  aidiyu.com → 301 → www.aidiyu   │
└──────────────────────────────────┘
```

## 为什么选这些

### VitePress 而非 VuePress

VitePress 配置少、构建快、开箱即用。alistgo.com 用的是 VuePress + vuepress-theme-hope，功能多但配置量大。我这个站不需要深度定制，VitePress 够了。

### Cloudflare Pages 而非自建

免费、自动 HTTPS、全球 CDN、Git push 自动部署。对于一个纯静态文档站来说，没有比这更省心的方案。建站成本为零——零服务器、零运维。

### 编辑此页

每个页面底部都有「编辑此页」链接，直接指向 GitHub 上的源文件。这意味着：

1. 发现错别字 → 点编辑 → 在网页上改 → commit → 30秒后更新
2. 不需要任何本地环境，浏览器就是编辑器
3. 谁都可以提改进

## 部署流程

```
本地写 .md → git push
  ↓
GitHub 触发 webhook
  ↓
Cloudflare Pages 拉代码
  ↓
npm run docs:build
  ↓
.vitepress/dist → 全球 CDN
```

从 push 到上线，大约30秒。

---

*相关链接：[部署说明](/low-language/deployment)*
