import { createContentLoader } from 'vitepress'
import { TAG_ORDER_INDEX } from './tag-taxonomy'

export interface Post {
  url: string
  frontmatter: {
    title: string
    date: string
    tags?: string[]
    keywords?: string[]
    draft?: boolean
  }
}

export interface TagNode {
  name: string
  path: string
  slug: string
  depth: number
  count: number
  posts: Post[]
  directPosts: Post[]
  children: TagNode[]
}

export interface KeywordGroup {
  name: string
  slug: string
  count: number
  posts: Post[]
}

interface MutableTagNode {
  name: string
  path: string
  children: Map<string, MutableTagNode>
  allPosts: Map<string, Post>
  directPosts: Map<string, Post>
}

const sortByDate = (a: Post, b: Post) =>
  new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()

const toSlug = (value: string) => value.replaceAll('/', '-')

export default createContentLoader('**/*.md', {
  transform(raw) {
    const posts = (raw as unknown as Post[]).filter(
      post => post.frontmatter.date && !post.frontmatter.draft,
    )

    const roots = new Map<string, MutableTagNode>()
    const keywordMap = new Map<string, Map<string, Post>>()

    for (const post of posts) {
      for (const rawTag of post.frontmatter.tags || []) {
        const parts = rawTag.split('/').map(part => part.trim()).filter(Boolean)
        if (parts.length === 0) continue

        let level = roots
        let path = ''
        let node: MutableTagNode | undefined

        for (const part of parts) {
          path = path ? `${path}/${part}` : part
          if (!level.has(part)) {
            level.set(part, {
              name: part,
              path,
              children: new Map(),
              allPosts: new Map(),
              directPosts: new Map(),
            })
          }
          node = level.get(part)!
          node.allPosts.set(post.url, post)
          level = node.children
        }

        node!.directPosts.set(post.url, post)
      }

      for (const rawKeyword of post.frontmatter.keywords || []) {
        const keyword = rawKeyword.trim()
        if (!keyword) continue
        if (!keywordMap.has(keyword)) keywordMap.set(keyword, new Map())
        keywordMap.get(keyword)!.set(post.url, post)
      }
    }

    const sortNodes = (a: TagNode, b: TagNode) => {
      const aIndex = TAG_ORDER_INDEX.get(a.path) ?? Number.MAX_SAFE_INTEGER
      const bIndex = TAG_ORDER_INDEX.get(b.path) ?? Number.MAX_SAFE_INTEGER
      if (aIndex !== bIndex) return aIndex - bIndex
      return a.name.localeCompare(b.name, 'zh-CN')
    }

    const toNode = (node: MutableTagNode, depth: number): TagNode => {
      const children = Array.from(node.children.values())
        .map(child => toNode(child, depth + 1))
        .sort(sortNodes)

      const allPosts = Array.from(node.allPosts.values()).sort(sortByDate)
      const directPosts = Array.from(node.directPosts.values()).sort(sortByDate)

      return {
        name: node.name,
        path: node.path,
        slug: toSlug(node.path),
        depth,
        count: allPosts.length,
        posts: allPosts,
        directPosts,
        children,
      }
    }

    const tree = Array.from(roots.values())
      .map(root => toNode(root, 0))
      .sort(sortNodes)

    const keywords: KeywordGroup[] = Array.from(keywordMap.entries())
      .map(([name, map]) => {
        const keywordPosts = Array.from(map.values()).sort(sortByDate)
        return {
          name,
          slug: toSlug(name),
          count: keywordPosts.length,
          posts: keywordPosts,
        }
      })
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))

    return { tree, keywords }
  },
})
