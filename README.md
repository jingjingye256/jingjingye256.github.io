# jingjingye256.github.io

汤家烜的个人博客，纯静态双文件站。

## 文件结构

| 文件 | 放什么 |
| --- | --- |
| `index.html` | 页面结构、样式、路由与动效（一般不用改） |
| `data.js` | 全部内容：姓名、简介、时间线、联系方式、文章 |
| `README.md` | 本说明 |

没有构建步骤、没有后端、没有数据库，浏览器直接打开就能看。

## 日常改内容：只改 data.js

### 1. 改个人信息

打开 `data.js`，最上面就是 `PROFILE`：

| 字段 | 含义 |
| --- | --- |
| `name` / `brand` / `avatarText` | 名字、导航里的品牌名、头像上的字 |
| `role` / `geo` / `tagline` | 身份、城市、一句话介绍 |
| `intro` | 主页大卡里的那段介绍 |
| `tags` | 左栏“极客画像”的标签 |
| `stack` | 右栏技术栈，格式 `[名字, 备注]` |
| `about` | 关于页的正文段落数组 |
| `timeline` | 关于页时间线，`t` 时间 / `h` 标题 / `d` 说明 |
| `contacts` | 联系方式，`value` 是显示文字，`href` 是跳转链接 |

### 2. 加一篇文章

在 `POSTS` 数组**最前面**插一条（最新的排最上面）：

```js
{
  slug: "post-url",            // 地址会变成 #/post/post-url，只能用英文和连字符
  title: "文章标题",
  date: "2026-12-30",
  cat: "分类",
  tags: ["标签1", "标签2"],
  excerpt: "列表里显示的两行摘要。",
  body: `<p>正文，直接写 HTML。</p>
<h2>小标题</h2>
<p>段落。</p>`
}
```

正文里可用的标签：`<h2>` 小标题、`<p>` 段落、`<ul><li>` 列表、`<pre>` 代码块、`<blockquote>` 引言、行内 `<code>` 行内代码。

## 上线（只需做一次）

1. 仓库 **Settings** → 左侧 **Pages**
2. **Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)`，**Save**
4. 等 1 分钟，访问 https://jingjingye256.github.io

之后每次提交，网站会自己在几十秒内更新。

## 两种修改方式

**网页上改（不装任何东西）**：仓库里点开 `data.js` → 右上角铅笔 → 改 → `Commit changes`。

**本地改后 push**：

```bash
git clone https://github.com/jingjingye256/jingjingye256.github.io.git
cd jingjingye256.github.io
# 改 data.js
git add .
git commit -m "post: 新文章"
git push
```

## 以后想升级

文章多了可以换成 Astro + Fuwari：文章写成 `.md` 丢进 `src/content/posts/`，构建时自动出列表和归档。现有的 `data.js` 内容可以直接搬成 Markdown。
