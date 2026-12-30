/* =========================================================
   站点内容数据 —— 想改名字、简介、文章，只改这个文件
   ========================================================= */

const PROFILE = {
  name: "汤家烜",
  brand: "汤家烜 · BLOG",
  avatarText: "汤",
  role: "郑州科技学院 · 数据科学与大数据技术 · 2027 届",
  geo: "河南 · 郑州",
  tagline: "AI 应用开发方向。写 Agent 编排、后端和数据相关的复盘，也记录一些没什么用但挺开心的小实验。",
  intro: "在 AI 应用开发方向实习过半年：做过办公文件处理 Agent、金融 KYC 智能开户与合规审核、企业级 CRM 的 T3 子系统，毕设在做钓鱼网站识别。这里放踩过的坑、想明白的事，以及下次还会再犯的那部分。",

  tags: ["Python / FastAPI", "LangChain", "LangGraph", "DeepAgents", "AgentScope", "RAG 检索", "MySQL", "Vue 3", "Docker", "pytest"],

  stack: [
    ["Python / FastAPI", "后端"],
    ["LangGraph / DeepAgents", "主攻"],
    ["AgentScope", "在学"],
    ["RAG / 向量检索", "在学"],
    ["Vue 3", "前端"],
    ["MySQL / SQLite", "数据"],
    ["Docker / Git", "工程"]
  ],

  about: [
    "我是汤家烜，郑州科技学院数据科学与大数据技术专业 2027 届。方向是 AI 应用开发：后端主要用 Python 和 FastAPI，数据库用 MySQL 和 SQLite；Agent 侧在折腾 LangGraph、DeepAgents、AgentScope 和 RAG 检索；前端用 Vue 3 补界面。",
    "2026 年 6 月到 12 月在河南兵峰电子科技做 AI 大模型应用开发的实习。主要做的事是把业务流程画成状态图：资料上传、工具调用、RAG 检索串成一条链，中间接上人工审批节点形成审核闭环，覆盖办公文档处理和开户 KYC 两类场景。工作方式上更偏工程侧——需求拆解、接口契约设计、前后端联调、pytest 工作流单测和契约快照，最后交付设计文档和能跑的代码。",
    "学校里做过两个比较大的东西：一个六人协作的企业级 CRM，我负责 T3 子系统（49 张表、42 个接口、50 个统一错误码，六个人统一 MySQL 库结构）；一个是 AgentScope 的多 Agent 消息广播与流程编排，协程化之后主链路从 5.0s 降到 3.0s。毕设是《基于大数据的钓鱼网站识别模型构建与可视化实现》，用未清洗的原始数据集，五算法对比后选了 XGBoost。",
    "建这个站的动机很朴素：搜索结果记不住，聊天窗口里的答案过两周就找不到了，只有自己写一遍才真的留下来。"
  ],

  siteNote: "纯静态：index.html 放结构和样式，data.js 放全部内容，原生 JS 没有构建步骤，也没有后端和数据库。入口页的星尘和粒子文字是 canvas 画的，不依赖任何第三方库。",

  timeline: [
    { t: "2026.06 — 2026.12", h: "河南兵峰电子科技有限公司 · AI 大模型应用开发（实习）", d: "状态图编排串联资料上传、工具调用与 RAG 检索，接入人工审批节点，覆盖办公文档处理与开户 KYC 两类场景" },
    { t: "2026", h: "金融 KYC 智能开户与合规审核系统", d: "LangGraph 图与子图、Send 并行、两级人工中断审批，确定性风险评分与故障注入" },
    { t: "2026", h: "AI 办公文件处理 Agent 平台", d: "主 Agent 规划分派、子 Agent 分块上下文的办公智能体" },
    { t: "2026", h: "企业级 CRM · T3 子系统（六人协作）", d: "49 张表 / 42 个接口 / 50 个统一错误码，统一 MySQL 库结构" },
    { t: "2026", h: "AgentScope 多 Agent 消息广播与流程编排", d: "TeamPipeline 协程化，主链路 5.0s → 3.0s" },
    { t: "2026", h: "毕业设计：钓鱼网站识别", d: "未清洗原始数据集，五算法对比后选定 XGBoost" },
    { t: "2023 — 2027", h: "郑州科技学院 · 数据科学与大数据技术", d: "本科在读" }
  ],

  contacts: [
    { icon: "⌘", label: "GitHub", value: "jingjingye256", href: "https://github.com/jingjingye256" },
    { icon: "@", label: "邮箱", value: "1797005780@qq.com", href: "mailto:1797005780@qq.com" },
    { icon: "✎", label: "微信", value: "待填", href: "" }
  ]
};

const POSTS = [
  {
    slug: "langgraph-interrupt",
    title: "LangGraph 的人中断：KYC 开户里那两道人工审批",
    date: "2026-12-26",
    cat: "技术复盘",
    tags: ["LangGraph", "Agent", "状态机"],
    excerpt: "把流程里那道“人工复核”挪进图里当一个中断点之后，checkpoint、resume 和状态回写才终于对上了。这里是改造前后的差别。",
    body: `
<p>最开始我把人工审批放在图外面：图跑完，业务层收结果，等人点完同意，再重新调一次图。看起来能用，但一个问题反复出现——第二次调用时，模型不知道刚才走到哪一步，于是把前面已经做过的事情又做了一遍。</p>
<h2>问题出在状态没被记住</h2>
<p>图是有状态的，可状态活在 <code>checkpoint</code> 里。人在图外等待的时候，只要没有把 <code>thread_id</code> 带回去，第二次进来就是一条新线程，等于从零开始。</p>
<pre>graph.compile(checkpointer=SqliteSaver.from_conn_string("state.db"))
config = {"configurable": {"thread_id": task_id}}</pre>
<p>关键就是 <code>thread_id</code> 必须由业务侧生成并一路传下去，它相当于这次会话的主键。</p>
<h2>改成图内中断</h2>
<p>后来把两级审批点做成节点：节点只检查风险评分，触发阈值就抛 <code>interrupt()</code>，把待审材料塞回状态里。图会停在这里，checkpoint 落到 SQLite，接口返回一个“等待人工”的中间态给前端。</p>
<ul>
  <li>暂停时：把 <code>state.next</code> 和待审内容一起返回，前端据此渲染审批卡片</li>
  <li>同意时：带同一个 <code>thread_id</code> 调 <code>invoke(None, config)</code>，图从断点继续</li>
  <li>拒绝时：直接改状态里的分支标记，让它走兜底节点</li>
</ul>
<h2>踩到的两个细节</h2>
<p>一是中断节点不要做副作用，例如发通知、写业务表，因为恢复时这一节点可能被重新执行；真正的一次性动作要放在中断之后的下游节点。二是恢复时的输入不要塞全量状态，<code>None</code> 加命令就够了，塞多了会把旧字段覆盖掉。</p>
<blockquote>结论：需要有人参与的地方，不要在图外面绕一圈，让它成为图里的一个节点，状态才有地方存。</blockquote>`
  },
  {
    slug: "mcp-three-parts",
    title: "MCP 里的 Tool、Resource、Prompt 谁干什么",
    date: "2026-12-22",
    cat: "概念梳理",
    tags: ["MCP", "Function Calling", "Agent"],
    excerpt: "三个东西名字都挺抽象，但按“谁主动、谁被动、谁只是在准备上下文”来分，一次就能分清。",
    body: `
<p>刚接触 MCP 时我把三个字段当成同类，直到写了一个能跑的服务，才发现它们对应的是三种完全不同的交互方向。</p>
<h2>Tool：模型主动去调的动作</h2>
<p>带参数、有副作用、要模型自己决定什么时候用。常见的是查库、发消息、写文件。界定标准很简单——需要模型先想“我要做点什么”的，放 Tool。</p>
<h2>Resource：客户端主动去读的素材</h2>
<p>Resource 不靠模型决策，是宿主在拼上下文的时候按 URI 去取的，比如一份配置、一篇文档、一张表的结构。它像只读的挂载点，读出来的东西直接进上下文。</p>
<h2>Prompt：准备好的模板</h2>
<p>它不是一个动作，也不是一份素材，而是一段被参数化的提示词模板，用户或宿主挑一个来用。适合把固定的开场白、检查清单沉淀下来，避免每次手打。</p>
<h2>一句话记忆</h2>
<ul>
  <li>要“做事” → Tool</li>
  <li>要“读料” → Resource</li>
  <li>要“套模板” → Prompt</li>
</ul>
<blockquote>分不清的时候问自己：这个能力是谁发起的？模型发起是 Tool，宿主发起是 Resource，人选的是 Prompt。</blockquote>`
  },
  {
    slug: "office-agent-architecture",
    title: "办公文件处理 Agent：主 Agent 规划、子 Agent 分块",
    date: "2026-12-18",
    cat: "项目复盘",
    tags: ["Deep Agents", "架构", "Skill"],
    excerpt: "主 Agent 只负责规划和分派，子 Agent 各自背一块上下文，文件区负责把中间产物串起来。这一版终于不像一个大杂烩了。",
    body: `
<p>最早的版本把所有工具都塞给一个 Agent，结果是工具一多它就挑错，上下文也越来越长。拆成主 Agent 加子 Agent 之后，才勉强像一个工程结构。</p>
<h2>职责怎么切</h2>
<ul>
  <li>主 Agent：读需求、写 todo 列表、决定先做哪一步、把子任务派出去</li>
  <li>子 Agent：只拿自己那一小块上下文和工具，做完把结论写回文件区</li>
  <li>文件区：中间产物落在虚拟文件系统里，下一步靠读文件拿结果，而不是靠长对话传递</li>
</ul>
<h2>上下文隔离带来的变化</h2>
<p>把中间结果写进文件之后，主 Agent 不需要记住每个子 Agent 说过什么，只需要知道文件名和它代表什么。这样即使子 Agent 有自己的几十轮试错，也不会污染主干上下文。</p>
<pre>write_todos([{"task": "解析需求文档", "status": "in_progress"}])
subagent.run("提取表格字段并写入 /work/fields.md")</pre>
<h2>还不够好的地方</h2>
<p>todo 列表目前靠模型自己维护，偶尔会漏掉一步；后面打算加一层确定性校验，强制每一步都有产物文件落盘，没有就判定没完成。</p>`
  },
  {
    slug: "sqlite-checkpointer",
    title: "SQLite 当 checkpointer：并发写入踩过的三个坑",
    date: "2026-12-12",
    cat: "技术复盘",
    tags: ["SQLite", "LangGraph", "并发"],
    excerpt: "单机跑得很稳，两个人同时用就开始报 database is locked。三个坑分别是连接、事务和线程。",
    body: `
<p>SQLite 做持久化最大的优点是零部署，最大的问题是在并发下容易锁。我遇到的报错都是 <code>database is locked</code>，但原因各不相同。</p>
<h2>坑一：每个请求都新建连接</h2>
<p>连接一多，写锁竞争立刻变严重。改成进程内单例连接，并且打开 WAL 模式，读写不再互相堵。</p>
<h2>坑二：长事务把写锁占住</h2>
<p>把“读状态—模型调用—写状态”整段包在一个事务里，模型那几秒里别人完全写不进来。正确做法是事务只包真正的读写，模型调用放在事务外面。</p>
<h2>坑三：多线程共用同一连接</h2>
<p>SQLite 的连接对象默认不能跨线程。要么每个线程一个连接，要么在连接上加锁串行化，别指望它自己处理。</p>
<blockquote>结论：单机 SQLite 完全够用，但要把它当数据库对待——连接复用、短事务、明确线程边界。</blockquote>`
  },
  {
    slug: "thesis-phishing",
    title: "毕设复盘：钓鱼网站识别从原始数据到特征选择",
    date: "2026-12-05",
    cat: "毕设记录",
    tags: ["数据分析", "XGBoost", "论文"],
    excerpt: "数据集是未清洗的原始版，缺失值和字段含义都得自己核。这篇记一下我怎么从几十个字段里挑出能用的那些，以及为什么最后选了 XGBoost。",
    body: `
<p>题目做的是钓鱼网站识别，本质是二分类。真正花时间的不是模型，而是把数据口径弄清楚：字段是什么、缺失怎么处理、哪些特征其实是标签泄漏。</p>
<h2>先看数据再谈模型</h2>
<p>统计每列缺失率、取值分布、与目标字段的相关性。缺失超过一半且没有业务解释的列先砍掉；取值几乎全一样的列没有区分度，也砍掉。</p>
<h2>小心标签泄漏</h2>
<p>有些字段看起来很有用，实际是判定结果之后才产生的信息，比如某些统计型字段。这类进了模型，准确率会虚高，答辩一问就露馅。</p>
<h2>五个算法比完选谁</h2>
<p>把候选的五个模型放在同一套预处理和同一份划分上跑，比较准确率、召回、F1 和训练耗时；最终 XGBoost 在召回和稳定性的平衡上最稳，调参也最容易复现。</p>
<h2>类别不平衡怎么办</h2>
<p>正负样本不均衡时，优先看召回和 F1，不要只盯准确率；采样手段和阈值调整要写进流程里，保证可复现。</p>`
  },
  {
    slug: "sse-nginx",
    title: "SSE 流式输出在 Nginx 下一卡一卡的原因",
    date: "2026-11-28",
    cat: "技术复盘",
    tags: ["FastAPI", "Nginx", "前端"],
    excerpt: "本地流式输出一个字一个字蹦，容器化部署之后变成整段返回。问题不在后端，在 Nginx 的缓冲。",
    body: `
<p>本地用 <code>StreamingResponse</code> 一切正常，进了容器、挂上 Nginx 就变成等十几秒一次性返回。排查下来是反向代理在攒数据。</p>
<h2>关掉缓冲</h2>
<pre>proxy_buffering off;
proxy_cache off;
proxy_read_timeout 300s;
chunked_transfer_encoding on;</pre>
<p><code>proxy_buffering off</code> 让 Nginx 不攒包，事件才能立刻透传给浏览器。另外响应头里 <code>X-Accel-Buffering: no</code> 也能在应用层达成同样效果。</p>
<h2>还要注意的两点</h2>
<ul>
  <li>响应头必须是 <code>Content-Type: text/event-stream</code>，否则浏览器不按事件流解析</li>
  <li>中间任何一层压缩（gzip）都可能让流被攒起来，流式接口要显式跳过压缩</li>
</ul>`
  }
];
