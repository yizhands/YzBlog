<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()

const tags = computed(() => (frontmatter.value.tags || []) as string[])
const keywords = computed(() => (frontmatter.value.keywords || []) as string[])
const isDraft = computed(() => Boolean(frontmatter.value.draft))

const tagHref = (tag: string) =>
  withBase(`/tags.html#${encodeURIComponent(tag.replaceAll('/', '-'))}`)

const keywordHref = (keyword: string) =>
  withBase(`/tags.html#${encodeURIComponent(`kw-${keyword.replaceAll('/', '-')}`)}`)
</script>

<template>
  <div v-if="!isDraft && (tags.length || keywords.length)" class="doc-tags">
    <div v-if="tags.length" class="doc-tags-row">
      <span class="doc-tags-label">标签</span>
      <a v-for="tag in tags" :key="tag" :href="tagHref(tag)" class="post-tag">
        {{ tag }}
      </a>
    </div>

    <div v-if="keywords.length" class="doc-tags-row">
      <span class="doc-tags-label">关键词</span>
      <a
        v-for="keyword in keywords"
        :key="keyword"
        :href="keywordHref(keyword)"
        class="post-keyword"
      >
        #{{ keyword }}
      </a>
    </div>
  </div>
</template>
