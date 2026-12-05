<script setup lang="ts">
import { withBase } from 'vitepress'

interface Post {
  url: string
  frontmatter: {
    title: string
    date: string
  }
}

interface TagNode {
  name: string
  path: string
  slug: string
  depth: number
  count: number
  directPosts: Post[]
  children: TagNode[]
}

defineOptions({ name: 'TagTree' })

defineProps<{
  node: TagNode
  depth: number
}>()
</script>

<template>
  <details class="tag-node" :class="{ 'tag-root': depth === 0 }" open>
    <summary :id="node.slug" class="tag-summary">
      <span class="tag-name">{{ node.name }}</span>
      <span class="tag-count">{{ node.count }}</span>
    </summary>

    <div v-if="node.directPosts.length" class="tag-posts">
      <div v-for="post in node.directPosts" :key="post.url" class="category-post">
        <a :href="withBase(post.url)">{{ post.frontmatter.title }}</a>
        <span class="category-post-date">{{ post.frontmatter.date }}</span>
      </div>
    </div>

    <div v-if="node.children.length" class="tag-children">
      <TagTree
        v-for="child in node.children"
        :key="child.path"
        :node="child"
        :depth="depth + 1"
      />
    </div>
  </details>
</template>
