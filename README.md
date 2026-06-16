# DSEngine 官网 + 文档

DSEngine 的官方网站与文档索引，基于 [VitePress](https://vitepress.dev) 构建，产物为纯静态站点。

## 本地开发

```bash
npm install
npm run docs:dev      # 本地预览，默认 http://localhost:5173
```

## 构建

```bash
npm run docs:build    # 产物输出到 docs/.vitepress/dist
npm run docs:preview  # 预览构建产物
```

## 目录结构

```
docs/
  .vitepress/config.mts   # 站点配置（导航、侧边栏、主题）
  index.md                # 首页（hero + 功能特性）
  guide/                  # 指南
  reference/              # 参考与文档索引
  public/                 # 静态资源（logo 等）
```

## 部署（免费 + 稳定，不消耗 GitHub Actions 额度）

推荐 **Cloudflare Pages**（在 Cloudflare 自有基建上构建，不占用 GitHub Actions 分钟数）：

- Framework preset：`VitePress`（或 None）
- Build command：`npm run docs:build`
- Build output directory：`docs/.vitepress/dist`
- Node 版本：18 或 20

Netlify / Vercel 同理（同样自带构建）。仓库根已提供 `netlify.toml` 与 `vercel.json` 作为零配置参考。

> GitHub Pages 也可用，但其现代部署走 GitHub Actions：公开仓库不限量、私有仓库受额度限制。
> 若坚持用 GitHub Pages 且无额度，可改用「从分支部署」并提交预构建的 `dist`。
