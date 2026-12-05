---
title: 标签
---

<script setup>
import { withBase } from 'vitepress'
import { data as tagData } from './tags.data.ts'
</script>

<h1>标签</h1>

<p class="tag-intro">
  业务 / 开发 / 运维是父标签，一篇文章可以同时属于多个父标签；数字包含子标签文章。
</p>

<div class="tag-tree">
  <TagTree v-for="node in tagData.tree" :key="node.path" :node="node" :depth="0" />
</div>

<h2 id="keywords" class="section-title">关键词</h2>

<div class="post-tag-cloud">
  <a
    v-for="keyword in tagData.keywords"
    :key="keyword.name"
    :href="`#kw-${keyword.slug}`"
    class="tag-cloud-item"
  >
    #{{ keyword.name }}（{{ keyword.count }}）
  </a>
</div>

<div class="keyword-list">
  <div v-for="keyword in tagData.keywords" :key="keyword.name" class="category-item">
    <h3 :id="`kw-${keyword.slug}`" class="category-name">
      #{{ keyword.name }}
      <span class="category-count">（{{ keyword.count }} 篇）</span>
    </h3>
    <div v-for="post in keyword.posts" :key="post.url" class="category-post">
      <a :href="withBase(post.url)">{{ post.frontmatter.title }}</a>
      <span class="category-post-date">{{ post.frontmatter.date }}</span>
    </div>
  </div>
</div>
