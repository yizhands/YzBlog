# AGENTS.md

## 项目概览

基于 VitePress 的个人技术博客，用**层级标签**组织内容：`业务 / 开发 / 运维` 是三个父标签，一篇文章可以同时属于多个父标签。部署在 GitHub Pages（`https://yizhands.github.io/YzBlog/`）。

## 常用命令

| 命令 | 用途 |
|------|------|
| `pnpm docs:dev` | 启动开发服务器 |
| `pnpm docs:build` | 构建静态站点（输出到 `docs/.vitepress/dist/`） |
| `pnpm docs:preview` | 预览构建结果 |

没有 lint、test、typecheck 等其他命令。

## 内容结构

```
docs/
├── posts/
│   └── <文章目录>/<文章>.md   # 所有文章，图片放同目录 assets/
├── index.md                   # 首页（hero + 三个父标签入口 + 最新文章）
├── tags.md                    # 标签页（层级树 + 关键词）
├── index.data.ts              # 首页文章数据
├── tags.data.ts               # 层级标签 + 关键词聚合数据
├── tag-taxonomy.ts            # 标签树定义与展示顺序
└── .vitepress/
    ├── config.mts
    └── theme/
        ├── components/PostList.vue
        ├── components/TagTree.vue
        ├── components/TagLinks.vue
        └── style.css
```

## 文章 frontmatter

```yaml
---
title: 文章标题
date: 2026-01-01
tags:
  - 业务/供应链管理/销售管理
  - 开发/架构与实现
keywords:
  - Java
  - 状态机
---
```

- `tags` 中含 `/` 的是层级标签，父级自动聚合；一篇文章可以挂多个父标签
- `keywords` 是自由关键词，单独展示；不要把 `CI/CD`、`TCP/IP` 这类带斜杠的词写进 `tags`
- 不再使用 `section` / `category` 字段
- `date` 缺失或 `draft: true` 的文章不会进入首页和标签页

## 标签体系

父标签与子标签的规范顺序定义在 `docs/tag-taxonomy.ts`：

- 业务：主数据管理、供应链管理（采购/库存/销售）、生产管理、质量管理、财务管理、人力资源管理、设备管理、项目管理、报表设计
- 开发：编程语言、数据库开发、中间件、前端与建站、架构与实现、工程化与工具、平台与集成、测试与质量
- 运维：监控告警与可观测性、桌面与用户服务、基础设施运维、安全运维、备份容灾与业务连续性、资产成本与自动化

新增标签时：

- 临时标签可以直接写进 frontmatter，会出现在树末尾
- 需要固定顺序时，把路径加到 `tag-taxonomy.ts` 的 `TAG_TREE`

## 数据流与主题

- `tags.data.ts` 解析 `/` 层级，给每个父节点聚合子节点文章；`directPosts` 只含直接挂在该路径的文章
- `tags.md` 用 `TagTree` 递归渲染（锚点 slug 把 `/` 换成 `-`），关键词单独成组
- `TagLinks.vue` 通过主题 `doc-footer-before` 插槽在文章底部显示标签
- `PostList.vue` 首页最新文章显示标签与关键词 chips
- 链接统一走 `withBase()`；静态页链接带 `.html` 后缀（`cleanUrls: false`）

## 注意事项

- `"type": "module"` 是必需的，否则 `.data.ts` 中 `import from 'vitepress'` 会在构建时报 ESM 错误
- 安装新依赖后，如 esbuild 等原生模块的构建脚本被 pnpm 阻止，需运行 `pnpm approve-builds` 放行
- 静态资源根目录 `assets/` 主要放站点级文件（`.nojekyll`），文章图片优先与文章同目录
- 推送到 `main` 会触发 `.github/workflows/deploy.yml` 自动构建并部署
- 改动后至少运行一次 `pnpm docs:build` 验证
