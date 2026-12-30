# jingjingye256.github.io

个人博客，纯静态单文件站。

## 它是什么

- `index.html`：整个网站就这一个文件，CSS 和 JS 都写在里面
- 没有后端、没有数据库、没有构建步骤，浏览器直接打开就能看
- 入口页（星尘 + 粒子聚字）→ 主页三栏 → 文章列表/详情 → 关于，用 `#` 路由切换视图

## 怎么改成自己的

用浏览器打开 `index.html`，搜索下面几个关键字逐个替换：

| 搜什么 | 改成什么 | 在哪 |
| --- | --- | --- |
| `你的名字` | 你的名字或昵称 | 标题、导航、主页、页脚各处 |
| `POSTS = [` | 往下找，按同样格式加文章 | JS 里第一个入口 |
| `PROFILE = {` | 改简介、极客画像标签、技术栈 | 紧跟 POSTS 后面 |
| `class="avatar"` | 头像是首字占位，想换真图改这里 | 主页左栏 |

一篇文章的模板：

```js
{
  slug: "post-url",            // 地址会变成 #/post/post-url
  title: "文章标题",
  date: "2026-12-30",
  cat: "分类",
  tags: ["标签1", "标签2"],
  excerpt: "列表中显示的两行摘要。",
  body: `<p>正文，可以直接写 HTML。</p>
<h2>小标题</h2>
<p>段落。</p>`
}
```

## 怎么上线（只需做一次）

1. 打开仓库 **Settings** → 左侧 **Pages**
2. **Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)`，点 **Save**
4. 等 1 分钟，访问 https://jingjingye256.github.io

之后每次改完文件提交，网站会自己在几十秒内更新，不用再动 Pages 设置。

## 以后怎么改内容（两种方式）

**方式一：网页上改（不用装任何东西）**

打开仓库里的 `index.html` → 右上角铅笔图标 → 改 → 底部 Commit changes。

**方式二：本地改，push 上去**

```bash
git clone https://github.com/jingjingye256/jingjingye256.github.io.git
cd jingjingye256.github.io
# 改 index.html
git add .
git commit -m "add: 新文章"
git push
```

## 以后想升级成真正的博客系统

这套单文件站的短板是：文章一多就得手改数组，没有 Markdown、没有 RSS。
到时候可以换成 Astro + Fuwari：文章写成 `.md` 丢进 `src/content/posts/`，构建时自动出列表和归档，页面风格可以做得跟这类站一模一样。
