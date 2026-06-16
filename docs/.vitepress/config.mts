import { defineConfig } from 'vitepress'

// DSEngine 官网 + 文档索引
// 部署：构建命令 `npm run docs:build`，产物目录 `docs/.vitepress/dist`
// 在 Cloudflare Pages / Netlify / Vercel 上零配置即可托管（纯静态）。
export default defineConfig({
  title: 'DSEngine',
  description: '跨平台 C++ 游戏引擎 —— 多后端渲染、ECS、Lua 脚本与一条龙工具链',
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,

  head: [
    ['meta', { name: 'theme-color', content: '#646cff' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: 'DSEngine · 跨平台 C++ 游戏引擎' }],
    ['meta', { name: 'og:description', content: '多后端渲染、ECS、Lua 脚本与一条龙工具链' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/what-is-dsengine' },
      { text: '文档索引', link: '/reference/' },
      {
        text: '0.1.0-alpha',
        items: [
          { text: '更新日志', link: '/reference/changelog' },
          { text: '路线图', link: '/reference/roadmap' },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '入门',
          items: [
            { text: '什么是 DSEngine', link: '/guide/what-is-dsengine' },
            { text: '快速开始', link: '/guide/getting-started' },
          ],
        },
        {
          text: '核心概念',
          items: [
            { text: '整体架构', link: '/guide/architecture' },
            { text: '渲染（多后端 RHI）', link: '/guide/rendering' },
            { text: '脚本（Lua）', link: '/guide/scripting' },
            { text: '物理', link: '/guide/physics' },
          ],
        },
        {
          text: '工具链',
          items: [
            { text: 'dse 命令行', link: '/guide/cli' },
            { text: '打包与分发', link: '/guide/distribution' },
          ],
        },
      ],
      '/reference/': [
        {
          text: '参考',
          items: [
            { text: '文档索引', link: '/reference/' },
            { text: '功能特性一览', link: '/reference/features' },
            { text: '平台支持', link: '/reference/platforms' },
            { text: '路线图', link: '/reference/roadmap' },
            { text: '更新日志', link: '/reference/changelog' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/lff2116788383/DSEngine' },
    ],

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdatedText: '最后更新',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',

    footer: {
      message: '基于 MIT 许可证发布（引擎本体）。第三方组件许可证见随包 THIRD_PARTY_LICENSES.md。',
      copyright: 'Copyright © 2026 DSEngine',
    },
  },
})
