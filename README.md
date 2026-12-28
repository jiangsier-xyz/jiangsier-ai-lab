# jiangsier-ai-lab

姜丝儿 AI 研究所（JIANGSIER AI RESEARCH LAB）—— AI Agent 技术研究与实验展示站点。
线上地址：<https://lab.langauto.tech>，静态门户 + 专题文章，部署在 Cloudflare Workers（Static Assets）。

## 已发布专题

| 专题 | 路径 | 简介 |
|---|---|---|
| 使用 Happy 连接你的 Agents | `/happy/` | 将本地 CLI 与云端集群的 Agents 收拢到统一工作台，电脑端编排、手机端加密遥控 |
| 异构 Agents 共享知识库 | `/agents-knowledge/` | 端到端加密的跨设备共享知识库：目录权限、安全护栏与多 Agent 接力 |
| 随时电联你的 AI 秘书 | `/voice-call/` | 无需装 App，普通电话实时接通 OpenClaw AI 秘书，支持拨入求助与主动来电提醒 |
| 在 Kubernetes 上做云桌面 | `/k8s-desktop/` | 拆解云桌面的六层架构、容器与虚拟机路线取舍、开源组合与商业化门槛 |
| 三种 AI 助手怎么选 | `/muse/` | Meta Muse、OpenClaw 与 Hermes Agent 功能体验全景对比 |
| Cloudflare Tunnel 原理与用法 | `/cftunnel/` | 无需公网 IP 与开放端口，由内向外建加密长连接安全暴露内网服务 |
| 用代码制作视频 | `/blender/` | 图形技术与视频制作交叉调研：Blender、Manim、three.js 等技术路线与作品案例 |

## 目录结构

```
public/                  # 静态资源根目录（Workers Static Assets）
  portal/index.html      # 主页（Worker 将 / 重写到此处）
  portal/assets/         # banner 视频 / 海报图
  <section>/             # 各专题文章及其资源
src/index.js             # Worker：/ 重写 + 各专题尾斜杠 301，其余交给静态资源
wrangler.jsonc           # Worker 配置（含自定义域名 lab.langauto.tech）
.github/workflows/deploy-cloudflare.yml  # push main 自动部署
```

## 路由规则

- `/` → 返回主页 `portal/index.html`
- `/muse`、`/blender`、`/happy`、`/agents-knowledge`、`/voice-call`、`/k8s-desktop`、`/cftunnel` → 301 到对应尾斜杠路径
- 其余路径按静态文件直出，未命中返回 404

## 发布一篇文章

1. 将文章静态文件放入 `public/<section>/`（如 `public/muse/index.html`）
2. 若 section 不在 `src/index.js` 的 `SECTIONS` 列表中，加进去（获得尾斜杠 301）
3. 在主页 `public/portal/index.html` 加一张 `poster-card` 卡片（样式已保留）
4. push 到 main，GitHub Actions 自动部署

## 部署

GitHub Actions（`.github/workflows/deploy-cloudflare.yml`）在 push main 时通过
`cloudflare/wrangler-action@v3` 执行 `wrangler deploy`，依赖两个 Secret（已在组织级配置）：

| Secret | 说明 |
|---|---|
| `CLOUDFLARE_API_TOKEN` | API Token，需 Workers Scripts:Edit 权限（自定义域名还需 Zone 相关权限） |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |

自定义域名 `lab.langauto.tech` 要求 `langauto.tech` zone 已托管在同一 Cloudflare 账户。

## 本地开发

```bash
npm install
npm run dev        # wrangler dev，默认 http://localhost:8787
```

端口被占用时可换端口：`npm run dev -- --port 8799`。