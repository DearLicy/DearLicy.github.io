# DearLicy Notes

一个基于 Astro、Markdown/MDX 和 GitHub Pages 的现代化中文技术知识库。

## 本地开发

```sh
pnpm install
pnpm dev
```

生产构建：

```sh
pnpm build
pnpm preview
```

## 发布到 GitHub Pages

推荐使用名为 `用户名.github.io` 的 GitHub 仓库，这样站点可以直接使用 `https://用户名.github.io/`，无需购买域名。

1. 在仓库 Settings → Pages → Build and deployment 中选择 GitHub Actions。
2. 将仓库推送到 `main` 分支。
3. `Deploy to GitHub Pages` 工作流会自动构建并发布 `dist/`。

如果使用普通项目仓库，需要在 Actions 环境中设置 `BASE_PATH=/仓库名`，并把 `SITE_URL` 设置为实际的 Pages 地址。

## 写文章

文章位于 `src/content/posts/`，支持 Markdown 和 MDX。front matter 示例：

```yaml
---
title: 文章标题
description: 一句话说明文章解决什么问题。
publishedAt: 2026-12-19
category: 前端
tags:
  - Astro
  - UI
featured: false
draft: false
---
```

可使用 `Callout`、`Steps` 等组件增强教程表达，页面仍会生成纯静态 HTML。

## 设计原则

- 内容优先，首页不堆砌卡片。
- 动效使用 CSS 和原生 Web API，并支持 `prefers-reduced-motion`。
- 搜索、目录、主题、收藏和阅读历史均为静态站点上的渐进增强。
- 不接入运行时后端；收藏与阅读记录只保存在当前浏览器。
