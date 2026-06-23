## Context

当前个人品牌站使用 React 19、Vite 7、TypeScript 和 Tailwind CSS v4 构建，部署到 GitHub Pages，base path 为 `/my-website/`。站点已有 Hero、Navigation、Project Section 等主要内容，但 SEO 基础信息和爬虫声明尚未形成规格。

本次变更重点是静态站点层面的基础 SEO：HTML metadata、社交分享 metadata、语义化 HTML 审查和 robots.txt。由于站点是静态单页应用，不引入 SSR、后端或动态 sitemap。

## Goals / Non-Goals

**Goals:**
- 在 `index.html` 中设置清晰的 `title` 和 `description`。
- 添加基础社交身份 metadata，例如 Open Graph 和 Twitter Card 基础字段。
- 审查页面语义化 HTML，确保主要区域、导航和标题层级合理。
- 添加 `robots.txt`，允许 Google 爬虫索引站点。

**Non-Goals:**
- 不实现 SSR。
- 不实现动态 sitemap。
- 不实现 JSON-LD 结构化数据。
- 不实现多页面或多语言 SEO 路由。

## Decisions

1. **在 `index.html` 中管理基础 metadata**
   - Vite 单页应用的入口 HTML 是最直接、最稳定的 metadata 管理位置。
   - 包括 `title`、`meta name="description"`、Open Graph 和 Twitter Card 基础标签。

2. **使用静态 `robots.txt` 声明允许索引**
   - 在 Vite `public` 目录中添加 `robots.txt`，构建时直接输出到站点根路径。
   - 内容允许 Googlebot 和通用爬虫抓取。

3. **语义化 HTML 以现有 React 组件结构为基础调整**
   - 保留视觉样式不变，仅审查和必要调整标签语义。
   - 页面应有一个主 `main`，导航使用 `nav`，主要内容区使用 `section`，项目卡片可使用 `article`。

4. **社交身份支持采用基础 metadata 而非动态卡片生成**
   - 静态 Open Graph/Twitter metadata 足以满足基础社交分享识别。
   - 不生成动态 og image，不引入后端服务。

## Risks / Trade-offs

- [SPA metadata 不随路由变化] → 当前是单页个人站，使用全站静态 metadata 即可。
- [GitHub Pages base path 影响 URL] → metadata URL 应使用站点的公开 GitHub Pages 地址或保持不依赖动态路径。
- [robots.txt 路径错误] → 使用 Vite `public/robots.txt`，确保构建输出到根路径。
- [语义调整影响样式] → 只修改标签语义或无视觉影响的属性，避免重构 UI。
