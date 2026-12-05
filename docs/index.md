---
layout: home

hero:
  name: YzBlog
  text: 技术博客
  tagline: 记录学习，分享技术
  actions:
    - theme: brand
      text: 开始阅读
      link: /tags
    - theme: alt
      text: GitHub
      link: https://github.com/yizhands

features:
  - icon: 💼
    title: 业务
    details: 主数据、供应链、生产、质量、财务、人力、设备、项目与报表
    link: /tags.html#业务
    linkText: 浏览业务标签
  - icon: 💻
    title: 开发
    details: 编程语言、数据库、中间件、前端、架构与工程化
    link: /tags.html#开发
    linkText: 浏览开发标签
  - icon: 🛠️
    title: 运维
    details: 监控、桌面服务、基础设施、安全、容灾与资产成本
    link: /tags.html#运维
    linkText: 浏览运维标签
---

<script setup>
import { data as posts } from './index.data.ts'
</script>

<PostList :posts="posts" />
