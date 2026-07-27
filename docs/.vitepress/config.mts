import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "岭创之夏 2026",
  description: "西安电子科技大学广州研究院 · 暑期岭南创新人才工程实践活动 — 项目成果展示平台",
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '作品展示', link: '/projects/' },
      {
        text: '提交指南',
        link: '/guide/'
      },
      { text: '关于活动', link: '/about' }
    ],

    sidebar: {
      '/projects/': [
        {
          text: '作品展示',
          items: [
            { text: '项目总览', link: '/projects/' },
            { text: '样例项目：智能农业监测系统', link: '/projects/sample' },
          ]
        }
      ],
      '/guide/': [
        {
          text: '提交指南',
          items: [
            { text: '小组长上传教程', link: '/guide/' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/binbatlab/26-class-weekly' }
    ],

    // 页脚
    footer: {
      message: '西安电子科技大学广州研究院',
      copyright: 'Copyright © 2026 岭创之夏'
    },

    // 搜索配置
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    // 编辑链接
    editLink: {
      pattern: 'https://github.com/binbatlab/26-class-weekly/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    // 最后更新时间
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },

    // 大纲标题
    outline: {
      label: '页面导航',
      level: [2, 3]
    },

    // 文档页脚（上一页/下一页）
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 暗色模式切换
    darkModeSwitchLabel: '主题切换',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    notFound: {
      title: '页面未找到',
      quote: '你来到了知识的荒原...',
      linkLabel: '返回首页',
      linkText: '带我回首页'
    }
  }
})
