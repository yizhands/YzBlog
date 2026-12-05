<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{
  posts: Array<{
    url: string
    frontmatter: {
      title: string
      date: string
      tags?: string[]
      keywords?: string[]
    }
  }>
}>()

const tagHref = (tag: string) =>
  withBase(`/tags.html#${encodeURIComponent(tag.replaceAll('/', '-'))}`)

const keywordHref = (keyword: string) =>
  withBase(`/tags.html#${encodeURIComponent(`kw-${keyword.replaceAll('/', '-')}`)}`)

const tagLabel = (tag: string) => tag.split('/').pop() || tag
</script>

<template>
  <div class="post-list">
    <h2>最新文章</h2>
    <div v-if="posts.length === 0" class="post-item">
      <p>还没有文章，即将更新...</p>
    </div>
    <div v-for="post in posts" :key="post.url" class="post-item">
      <div class="post-title">
        <a :href="withBase(post.url)">{{ post.frontmatter.title }}</a>
      </div>
      <div class="post-meta">
        <span class="post-date">{{ post.frontmatter.date }}</span>

        <span v-if="post.frontmatter.tags?.length" class="post-tags">
          <a
            v-for="tag in post.frontmatter.tags"
            :key="tag"
            :href="tagHref(tag)"
            class="post-tag"
            :title="tag"
          >
            {{ tagLabel(tag) }}
          </a>
        </span>

        <span v-if="post.frontmatter.keywords?.length" class="post-keywords">
          <a
            v-for="keyword in post.frontmatter.keywords.slice(0, 3)"
            :key="keyword"
            :href="keywordHref(keyword)"
            class="post-keyword"
          >
            #{{ keyword }}
          </a>
        </span>
      </div>
    </div>
  </div>
</template>
