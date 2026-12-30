---
title: 'SSE 流式输出在 Nginx 下一卡一卡的原因'
date: 2026-11-28
cat: '技术复盘'
tags: ['FastAPI', 'Nginx', '前端']
excerpt: '本地流式输出一个字一个字蹦，容器化部署之后变成整段返回。问题不在后端，在 Nginx 的缓冲。'
---

本地用 `StreamingResponse` 一切正常，进了容器、挂上 Nginx 就变成等十几秒一次性返回。排查下来是反向代理在攒数据。

## 关掉缓冲

```nginx
proxy_buffering off;
proxy_cache off;
proxy_read_timeout 300s;
chunked_transfer_encoding on;
```

`proxy_buffering off` 让 Nginx 不攒包，事件才能立刻透传给浏览器。另外响应头里 `X-Accel-Buffering: no` 也能在应用层达成同样效果。

## 还要注意的两点

- 响应头必须是 `Content-Type: text/event-stream`，否则浏览器不按事件流解析
- 中间任何一层压缩（gzip）都可能让流被攒起来，流式接口要显式跳过压缩
