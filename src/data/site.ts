// 站点身份与关于页数据：改名字、简介、时间线、联系方式只改这个文件
export const SITE = {
  name: '夜航',
  brand: '夜航 · BLOG',
  avatarText: '夜',
  role: 'AI 应用开发 · 数据科学与大数据技术',
  description: 'AI 应用开发、Agent 编排与数据相关的复盘笔记',
  tagline:
    'AI 应用开发方向。写 Agent 编排、后端和数据相关的复盘，也记录一些没什么用但挺开心的小实验。',
  intro:
    '手上做过的几个东西：办公文件处理 Agent、金融 KYC 智能开户与合规审核、企业级 CRM 里的一块子系统。这里放踩过的坑、想明白的事，以及下次还会再犯的那部分。',
  tags: [
    'Python / FastAPI',
    'LangChain',
    'LangGraph',
    'DeepAgents',
    'AgentScope',
    'RAG 检索',
    'MySQL',
    'Vue 3',
    'Docker',
    'pytest'
  ],
  stack: [
    ['Python / FastAPI', '后端'],
    ['LangGraph / DeepAgents', '主攻'],
    ['AgentScope', '在学'],
    ['RAG / 向量检索', '在学'],
    ['Vue 3', '前端'],
    ['MySQL / SQLite', '数据'],
    ['Docker / Git', '工程']
  ],
  about: [
    '夜航是我的网名，不是真名。方向是 AI 应用开发：后端主要用 Python 和 FastAPI，数据库用 MySQL 和 SQLite；Agent 侧在折腾 LangGraph、DeepAgents、AgentScope 和 RAG 检索；前端用 Vue 3 补界面。',
    '项目主线大概是把业务流程画成状态图：资料上传、工具调用、RAG 检索串成一条链，中间接上人工审批节点形成审核闭环，覆盖办公文档处理和开户 KYC 两类场景。做法上更偏工程侧——需求拆解、接口契约设计、前后端联调、pytest 工作流单测和契约快照，最后交付设计文档和能跑的代码。',
    '另外两件：一个六人协作的企业级 CRM，我负责其中一块子系统（49 张表、42 个接口、50 个统一错误码，六个人统一 MySQL 库结构）；一个多 Agent 的消息广播与流程编排，协程化之后主链路从 5.0s 降到 3.0s。',
    '建这个站的动机很朴素：搜索结果记不住，聊天窗口里的答案过两周就找不到了，只有自己写一遍才真的留下来。'
  ],
  siteNote:
    'Astro 5 静态构建：文章写在 src/content/posts/ 里，一个 .md 生成一个独立页面；构建产物是纯静态 HTML，没有后端和数据库，也没有运行时框架。',
  timeline: [
    {
      t: '2026',
      h: '金融 KYC 智能开户与合规审核系统',
      d: 'LangGraph 图与子图、Send 并行、两级人工中断审批，确定性风险评分与故障注入'
    },
    {
      t: '2026',
      h: 'AI 办公文件处理 Agent 平台',
      d: '主 Agent 规划分派、子 Agent 分块上下文的办公智能体'
    },
    {
      t: '2026',
      h: '企业级 CRM 子系统（六人协作）',
      d: '49 张表 / 42 个接口 / 50 个统一错误码，统一 MySQL 库结构'
    },
    {
      t: '2026',
      h: '多 Agent 消息广播与流程编排',
      d: 'TeamPipeline 协程化，主链路 5.0s → 3.0s'
    }
  ],
  contacts: [
    { icon: '⌘', label: 'GitHub', value: 'jingjingye256', href: 'https://github.com/jingjingye256' },
    { icon: '@', label: '邮箱', value: '待填', href: '' },
    { icon: '✎', label: '微信', value: '待填', href: '' }
  ]
};

// 内容集合里 post.id 带 .md 后缀，URL 里要去掉：langgraph-interrupt.md -> langgraph-interrupt
export function postSlug(id: string): string {
  return id.replace(/\.md$/, '');
}

export function zhDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
