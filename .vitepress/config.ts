import { defineConfig } from 'vitepress'

export default defineConfig({
  srcDir: 'docs',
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
      {
        text: 'AI 低语',
        items: [
          { text: '关于 AI 低语', link: '/ai-low-language/about' },
          { text: '纱窗厂与 AI', link: '/ai-low-language/factory-and-ai' },
          { text: '技术栈', link: '/ai-low-language/tech-stack' },
          { text: '深夜追问', link: '/ai-low-language/philosophy' },
          { text: '工具即延伸', link: '/ai-low-language/tools' },
        ]
      },
      {
        text: '低语',
        items: [
          { text: '关于这个站', link: '/low-language/about-site' },
          { text: '部署说明', link: '/low-language/deployment' },
          { text: '道德经第58章', link: '/low-language/daodejing-58' },
        ]
      },
      {
        text: '实践',
        items: [
          { text: 'ERP 公式导出', link: '/practice/erp-formulas' },
        ]
      },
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
  ignoreDeadLinks: true,
})
