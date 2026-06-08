# agent.md

## 2026-06-08

- 创建 Next.js + TypeScript 个人求职展示站，采用 App Router、原生 CSS 和结构化简历数据。
- 将原始简历 PDF 复制到 `public/resume-wanglei.pdf`，页面提供下载入口；网页正文不直接展示手机号和年龄。
- 增加原创 AI 工程化主题首屏视觉资产 `public/images/ai-engineering-hero.png`。
- 增加 Docker 多阶段构建配置，启用 Next.js standalone 输出，默认暴露 `3000` 端口。
- 验证时发现 `eslint@10.4.1` 与当前 Next ESLint 插件链存在运行时兼容问题，首版将 `npm run lint` 调整为 `tsc --noEmit`，继续保留精确锁定依赖。
- 增加 `scripts/prepare-standalone.mjs`，在构建后同步静态资源，确保本地 `npm start` 与 Docker standalone 运行方式一致。
- Dockerfile 默认基础镜像保持 `node:22-alpine`，同时增加 `NODE_IMAGE` 构建参数，便于在 Docker Hub 拉取受阻时使用本地已有 Node 22 镜像验证。
- 根据 `npm audit --omit=dev` 结果，为 Next.js 依赖链中的 PostCSS 增加 `overrides.postcss=8.5.15`，规避 `<8.5.10` 的中危 XSS 通告。
