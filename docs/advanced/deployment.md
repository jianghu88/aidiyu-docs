# 部署说明

## 自动部署（推荐）

推送到 GitHub `main` 分支后，Cloudflare Pages 会自动：

1. 拉取最新代码
2. 执行 `npm run docs:build`
3. 将 `.vitepress/dist/` 目录发布到全球 CDN
4. 绑定的域名 `aidiyu.com` 自动生效

整个过程约 30-60 秒。

## 查看部署状态

Cloudflare Dashboard → Workers & Pages → aidiyu-docs → 部署 标签页。

## 回滚

如果某次部署有问题，在部署记录中找到上一次成功的版本，点「回滚」即可。
