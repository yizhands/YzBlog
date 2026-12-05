import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import PostList from './components/PostList.vue'
import TagLinks from './components/TagLinks.vue'
import TagTree from './components/TagTree.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-footer-before': () => h(TagLinks),
    })
  },
  enhanceApp({ app }) {
    app.component('PostList', PostList)
    app.component('TagTree', TagTree)
  },
}
