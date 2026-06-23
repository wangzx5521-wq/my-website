## Context

当前个人品牌站已有 Hero Section 和 Navigation Bar。导航栏中的“项目”链接已经指向 `projects` section，但该区域目前只是基础占位。新增 Project Section 需要替换现有占位区，并与现有页面的科技感、明亮/暗黑模式、Tailwind CSS v4 实现方式保持一致。

本次还需要修改 Hero Section 的 CTA 行为：CTA 不再承担主题切换职责，而是引导用户跳转到新的 Project Section。主题切换如果仍需保留，应避免与本次 CTA 目标冲突，并确保不违反本次范围。

## Goals / Non-Goals

**Goals:**
- 在 Hero Section 下方提供真实 Project Section。
- 使用卡片式布局展示至少 4 个项目。
- 每个项目卡片包含项目截图、项目名称、项目见解和 GitHub 链接。
- 卡片在鼠标悬浮时提供轻量微特效。
- Hero Section 的 CTA 按钮跳转到 `projects` section。
- 继续兼容现有导航栏的“项目”链接。

**Non-Goals:**
- 不实现项目详情页。
- 不实现项目搜索功能。
- 不引入后端 API、路由或动态数据加载。

## Decisions

1. **使用独立 `ProjectsSection` 组件承载项目展示区**
   - 现有 `ProjectsSection` 占位组件将升级为真实项目卡片区。
   - 项目数据使用本地常量数组维护，避免引入后端或动态数据依赖。

2. **使用响应式 CSS Grid 实现卡片布局**
   - 移动端单列展示，平板/桌面端多列展示。
   - 保证至少 4 个项目在不同屏幕下都可读、可访问。

3. **项目截图使用静态渐变占位图或本地可访问图片表达视觉截图区域**
   - 每张卡片必须包含图片语义，可使用 `img` 元素并设置 `loading="lazy"`。
   - 如果暂时没有真实项目截图，使用项目内可控的 SVG data URI 或静态占位图，避免外部网络依赖。

4. **Hover 微特效只作用于卡片视觉反馈**
   - 允许使用 Tailwind 的 `hover:` 样式，例如轻微上浮、边框增强或背景变化。
   - 不实现复杂动画、不使用 JS 动画、不使用项目详情跳转。

5. **Hero CTA 改为锚点链接**
   - CTA 使用 `<a href="#projects">`，通过已有 `scroll-behavior: smooth` 平滑滚动到项目区。
   - CTA 文案应明确表达“查看项目”或类似意图。

## Risks / Trade-offs

- [没有真实截图素材] → 使用本地可控占位图，保留 `img` 与 `loading="lazy"` 结构，后续可替换。
- [Hover 微特效可能与不做复杂动画冲突] → 仅使用轻量 `hover:` 视觉反馈，不引入 JS 动画。
- [Hero CTA 原有主题切换入口被替换] → 如果仍需主题切换，应保留为次要按钮或独立控件，避免 CTA 语义混乱。
- [项目区内容过重影响首屏性能] → 图片懒加载，并将项目区放在 Hero 下方。
