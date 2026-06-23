## Why

个人品牌站需要基础 SEO 优化，让搜索引擎和社交平台能够正确识别页面主题、描述和站点身份。当前站点已经具备主要内容区域，但还缺少明确的 HTML metadata、语义化结构审查和 robots.txt 搜索引擎索引声明。

新增 SEO 基础能力可以提升页面在搜索结果和社交分享中的可理解性，同时确保 Google 爬虫可以索引站点。

## What Changes

- 设置 HTML 基础标签，包括 `title` 和 `description`。
- 增加社交身份相关 metadata，用于基础社交分享识别。
- 审查并调整页面语义化 HTML，确保主要区域使用合适的结构标签。
- 添加 `robots.txt`，允许 Google 爬虫索引站点。

## Out of Scope

- 不做动态 sitemap 生成。
- 不做服务端渲染 SSR。
- 不做结构化数据 JSON-LD。
- 不做多页面 SEO 路由配置。

## Capabilities

### New Capabilities
- `seo`: 定义个人品牌站的基础 HTML metadata、社交分享 metadata、语义化 HTML 审查和 robots.txt 爬虫索引支持。

### Modified Capabilities
- `hero-section`: 需要保证首屏使用语义化结构，页面只有一个主要 `h1`。
- `navigation`: 需要保证导航使用语义化 `nav` 和可访问标签。
- `project-section`: 需要保证项目展示区使用语义化 section 与标题层级。

## Impact

- 影响 `index.html` 的 metadata。
- 影响页面 HTML 结构与可访问性语义，但不改变视觉设计目标。
- 需要新增 `public/robots.txt` 或等效静态资源。
- 不引入后端 API、SSR、动态 sitemap 或多页面路由。
