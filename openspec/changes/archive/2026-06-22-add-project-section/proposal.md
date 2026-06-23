## Why

个人品牌站目前已有 Hero Section 和顶部导航，但“项目”区域仍只是基础锚点占位，无法展示实际作品能力。新增项目展示区可以让访问者在首屏之后快速了解代表项目、项目洞察和 GitHub 入口，从而提升个人品牌站的可信度与转化能力。

同时，Hero Section 的 CTA 按钮目前只用于主题切换，不符合引导用户继续浏览作品的目标。需要将 Hero CTA 调整为跳转到新的项目展示区，让首屏与项目区形成明确的信息流。

## What Changes

- 新增显示在 Hero Section 下方的 Project Section。
- Project Section 使用卡片式布局展示项目。
- 每个项目卡片包含：项目截图、项目名称、项目见解、GitHub 链接。
- 至少展示 4 个项目卡片。
- 项目卡片在鼠标悬浮时提供轻量微特效。
- 修改 Hero Section 的 CTA 按钮，使其锚点跳转到 Project Section。

## Out of Scope

- 不做项目详情页。
- 不做项目搜索功能。

## Capabilities

### New Capabilities
- `project-section`: 定义个人品牌站项目展示区的布局、项目卡片内容、最少展示数量和卡片悬浮微特效。

### Modified Capabilities
- `hero-section`: Hero Section 的 CTA 按钮需要跳转到新的项目展示区。
- `navigation`: 现有“项目”导航链接需要继续指向 `projects` section，并与新的 Project Section 保持一致。

## Impact

- 影响首页 Hero Section 下方内容结构。
- 现有 `ProjectsSection` 占位内容将被替换为真实项目卡片展示区。
- Hero Section 的 CTA 行为将从主题切换调整为项目区锚点跳转。
- 需要确保新增项目截图使用 lazy loading，符合项目图片性能约束。
- 不引入项目详情页、搜索功能、后端 API 或额外路由。
