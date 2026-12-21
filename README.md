# jiangsier-ai-lab

姜丝儿 AI 研究所（JIANGSIER AI RESEARCH LAB）静态门户，部署在 Cloudflare Workers（Static Assets）。
路由结构复刻 research.tongyi.cn，文章后续按需加入。

## 目录结构

```
public/                  # 静态资源根目录（Workers Static Assets）
  portal/index.html      # 主页（Worker 将 / 重写到此处）
  portal/assets/         # banner 视频 / 海报图
src/index.js             # Worker：/ 重写 + 各专题尾斜杠 301，其余交给静态资源
wrangler.jsonc           # Worker 配置（含自定义域名 research.langauto.tech）
.github/workflows/deploy-cloudflare.yml  # push main 自动部署
```

## 路由规则（对齐 research.tongyi.cn 的 nginx）

- `/` → 返回 `portal/index.html`
- `/muse`、`/blender`、`/happy`、`/agents-knowledge`、`/voice-call`、`/qwen-report-202612` → 301 到对应尾斜杠路径
- 其余路径按静态文件直出，未命中返回 404

## 发布一篇文章

1. 将文章静态文件放入 `public/<section>/`（如 `public/muse/index.html`）
2. 若 section 不在 `src/index.js` 的 `SECTIONS` 列表中，加进去（获得尾斜杠 301）
3. 在主页 `public/portal/index.html` 加一张 `poster-card` 卡片（样式已保留）
4. push 到 main，GitHub Actions 自动部署

## 部署

GitHub Actions（`.github/workflows/deploy-cloudflare.yml`）在 push main 时通过
`cloudflare/wrangler-action@v3` 执行 `wrangler deploy`。需在仓库 Settings → Secrets 配置：

| Secret | 说明 |
|---|---|
| `CLOUDFLARE_API_TOKEN` | API Token，需 Workers Scripts:Edit 权限（自定义域名还需 Zone 相关权限） |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |

自定义域名 `research.langauto.tech` 要求 `langauto.tech`  zone 已托管在同一 Cloudflare 账户。
若 zone 尚未接入，先注释 `wrangler.jsonc` 中的 `routes`，用默认的 `*.workers.dev` 地址。

## 本地开发

```bash
npm install
npm run dev        # wrangler dev，默认 http://localhost:8787
```