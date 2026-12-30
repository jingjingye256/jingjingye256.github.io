# TJX · 个人博客

一个纯静态的个人博客：`index.html` 负责结构与样式，`data.js` 负责全部内容，原生 JS，没有构建步骤，也没有后端和数据库。

线上地址（开启 GitHub Pages 后生效）：`https://jingjingye256.github.io`

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构、CSS、入口页 canvas 动效、hash 路由 |
| `data.js` | 所有文案与文章（PROFILE + POSTS） |
| `README.md` | 本说明 |

## 改内容

只需要改 `data.js`，不用碰 `index.html`。

- 改名字、简介、技能标签：改开头的 `PROFILE`
  - `name`：站点上显示的名字（目前是缩写）
  - `brand`：左上角与入口页的品牌文字
  - `avatarText`：头像圆里的字
  - `role`：头像下的专业/方向一行
  - `geo`：留空则不显示地点，填了就显示在地点行
  - `tagline` / `intro`：左卡一句话与中间大卡的介绍
  - `about`：关于页的段落数组
  - `timeline`：关于页右侧时间线（`t` 时间、`h` 标题、`d` 说明）
  - `contacts`：联系方式（`value` 写“待填”就不展示真实信息）
- 加一篇文章：往 `POSTS` 数组里加一个对象

```js
{
  slug: "my-new-post",       // 用在地址栏 #/post/my-new-post
  title: "标题",
  date: "2026-12-30",
  cat: "技术复盘",
  tags: ["LangGraph", "Agent"],
  excerpt: "列表页显示的一两句话摘要",
  body: `<p>正文，直接写 HTML 标签</p>`
}
```

## 两种更新方式

1. 网页上改：打开仓库里对应的文件 → 右上角铅笔图标 → 改完点 Commit changes。一两分钟后自动重新发布。
2. 本地改：克隆仓库，改完 `git add . && git commit -m "update" && git push`。几十秒后网站自动更新。

## 上线（GitHub Pages，只需做一次）

仓库 → Settings → Pages → Source 选 `Deploy from a branch` → Branch 选 `main`、目录选 `/ (root)` → Save。

- 地址：`https://jingjingye256.github.io`（仓库名必须恰好等于 `<用户名>.github.io` 才能拿到这个根地址）
- 首次开启可能要等 1–2 分钟，期间访问 404 属于正常构建中
- 绑定自己的域名：买域名后在 Pages 里填 Custom domain，域名商那边加一条 CNAME 指向 `jingjingye256.github.io`

## 提醒

- 静态站的源码对访客是公开的（右键就能看），**不要把密钥、密码、真实个人信息写进任何前端文件**。
- 内容里只用缩写、项目描述和可公开的技术细节，不写真实姓名、学校、地址、公司名称与任职时段。
