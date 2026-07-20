import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'aidiyu.com',
  description: '文档站点',
  lang: 'zh-CN',

  themeConfig: {
    logo: '',
    siteTitle: 'aidiyu.com',

    nav: [
      { text: '首页', link: '/' },
    ],

    sidebar: [
      { text: '介绍', link: '/intro' },
      { text: '快速开始', link: '/getting-started' },
    ],

    editLink: {
      pattern: 'https://github.com/jianghu88/aidiyu-docs/edit/main/docs/:path',
      text: '编辑此页',
    },

    lastUpdated: true,
    lastUpdatedText: '最后更新',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/jianghu88/aidiyu-docs' }
    ],

    footer: {
      message: '基于 VitePress 构建',
      copyright: 'aidiyu.com'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    search: {
      provider: 'local'
    }
  },

  lastUpdated: true,
  cleanUrls: true,
})
