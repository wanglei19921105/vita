# 王磊个人独立网站

这是一个基于 Next.js App Router 的中文个人求职展示站，内容来自 `王磊简历.pdf` 的重组表达，突出前端架构、全栈交付、AI 工程化、工程效率和团队建设能力。

## 本地运行

```bash
npm install
npm run dev
```

默认访问地址：

```text
http://localhost:3000
```

## 验证命令

```bash
npm run lint
npm run build
npm start
```

`npm run lint` 使用 TypeScript 严格检查。项目保留 `eslint@10.4.1` 的精确版本，但当前 Next 插件链对 ESLint 10 仍有兼容缺口，所以首版不启用 `eslint-config-next`。

`npm run build` 会在构建后同步 `public` 和 `.next/static` 到 `.next/standalone`，因此 `npm start` 与 Docker 容器使用同一种 standalone 启动方式。

## Docker 部署

构建镜像：

```bash
docker build -t wanglei-resume-site .
```

Dockerfile 默认使用 `node:22-alpine`。如果服务器或本机已有其他 Node 22 基础镜像缓存，也可以临时覆盖：

```bash
docker build --build-arg NODE_IMAGE=node:22-bookworm-slim -t wanglei-resume-site .
```

运行容器：

```bash
docker run -d --name wanglei-resume-site -p 3000:3000 wanglei-resume-site
```

自有服务器建议使用 Nginx 或 Caddy 将域名反向代理到容器的 `3000` 端口，并在网关层配置 HTTPS。

正式域名上线后建议设置：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## 公开资源

- 首页：`/`
- 原始简历 PDF：`/resume-wanglei.pdf`

注意：PDF 是原始简历文件，包含手机号、年龄等个人信息；网页正文只公开邮箱和 GitHub。
