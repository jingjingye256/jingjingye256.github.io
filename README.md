# 夜航 · 个人博客

Astro 5 静态站点，每篇文章一个独立页面（`/posts/<slug>/`），带 RSS 与 sitemap，构建产物是纯静态 HTML，没有后端和数据库。

线上地址（Pages 切到 GitHub Actions 后生效）：`https://jingjingye256.github.io`

> 里面不写真实姓名、学校、地址、公司名称与任职时段；正文里不要放密钥、密码、真实个人信息（访客右键就能看到源码）。

## 目录结构

```
.
├─ astro.config.mjs        # site 域名、sitemap、代码高亮主题
├─ package.json
├─ src
│  ├─ data/site.ts         # 站名、简介、技能、关于页、时间线、联系方式
│  ├─ styles/global.css    # 全站样式（明暗主题变量都在开头）
│  ├─ layouts/Base.astro   # 公共壳：顶栏、页脚、主题切换
│  ├─ content
│  │  ├─ config.ts         # 文章 frontmatter 字段校验
│  │  └─ posts/*.md        # 每篇文章一个文件
│  └─ pages
│     ├─ index.astro       # / 入口页（粒子聚字）
│     ├─ home.astro        # /home/ 三栏主页
│     ├─ posts/index.astro # /posts/ 列表（关键词+标签筛选）
│     ├─ posts/[...slug].astro  # 每篇详情
│     ├─ about.astro       # /about/
│     └─ rss.xml.js        # /rss.xml
└─ .github/workflows/deploy.yml  # push 后自动构建并发布到 Pages
```

## 写一篇新文章

在 `src/content/posts/` 新建 `my-post.md`，文件名就是网址（`/posts/my-post/`）：

```markdown
---
title: '文章标题'
date: 2026-12-30
cat: '技术复盘'
tags: ['LangGraph', 'Agent']
excerpt: '列表页显示的一两句话摘要'
---

正文用 Markdown 写，代码块用三个反引号。
```

保存 → 提交 → 一两分钟后线上就有了。日期、标签、分类、篇数、RSS 全自动，不用改其他文件。

## 本地预览

需要 Node 20+：

```bash
npm install      # 首次
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 部署（只需做一次）

1. 仓库 → **Settings → Pages**
2. **Build and deployment → Source** 选 **GitHub Actions**（不要再选 Deploy from a branch）
3. 回到 **Actions** 标签页，能看到 `Deploy to GitHub Pages` 在跑；跑完打开 `https://jingjingye256.github.io`

之后每次 push 到 `main`，Actions 会自动 `npm install` → `npm run build` → 发布 `dist`，几十秒到两分钟。

> 如果 Pages 之前选的是“Deploy from a branch”，GitHub 会跑一条叫 `pages build and deployment` 的 Jekyll 流水线，它不认 Astro 源码，会报错。把 Source 改成 **GitHub Actions** 以后，这条 Jekyll 流水线就不再跑了。

## 绑定自己的域名（可选）

买域名后：Pages → Custom domain 填域名，域名商那边加 CNAME 指向 `jingjingye256.github.io`；同时把 `astro.config.mjs` 里的 `site` 改成新域名，RSS 和 sitemap 的绝对地址才正确。
