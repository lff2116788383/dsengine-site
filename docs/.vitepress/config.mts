import { defineConfig } from 'vitepress'

// DSEngine 官网 + 文档索引
// 部署：构建命令 `npm run docs:build`，产物目录 `docs/.vitepress/dist`
// 在 Cloudflare Pages / Netlify / Vercel 上零配置即可托管（纯静态）。

// ⚠️ 部署前请改成真实域名：用于 sitemap.xml 与 Open Graph 的绝对 URL。
const HOSTNAME = 'https://dsengine.dev'

export default defineConfig({
  title: 'DSEngine',
  description: '跨平台 C++ 游戏引擎 —— 多后端渲染、ECS、Lua 脚本与一条龙工具链',
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,
  // 关闭死链忽略：内部链接断了应在构建期失败，而不是被静默放过。
  ignoreDeadLinks: false,

  sitemap: {
    hostname: HOSTNAME,
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#6a7bff' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'DSEngine' }],
    ['meta', { property: 'og:title', content: 'DSEngine · 跨平台 C++ 游戏引擎' }],
    ['meta', { property: 'og:description', content: '多后端渲染、ECS、Lua 脚本与一条龙工具链' }],
    ['meta', { property: 'og:image', content: `${HOSTNAME}/og.png` }],
    ['meta', { property: 'og:url', content: HOSTNAME }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'DSEngine · 跨平台 C++ 游戏引擎' }],
    ['meta', { name: 'twitter:description', content: '多后端渲染、ECS、Lua 脚本与一条龙工具链' }],
    ['meta', { name: 'twitter:image', content: `${HOSTNAME}/og.png` }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/what-is-dsengine' },
      { text: 'Lua API', link: '/reference/lua-api' },
      { text: '展示', link: '/showcase/' },
      { text: '博客', link: '/blog/' },
      { text: '下载', link: '/download' },
      {
        text: '更多',
        items: [
          { text: '引擎对比', link: '/reference/compare' },
          { text: '常见问题', link: '/reference/faq' },
          { text: '文档索引', link: '/reference/' },
          { text: '关于', link: '/about/' },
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
            { text: '渲染（四后端 RHI）', link: '/guide/rendering' },
            { text: '脚本（Lua）', link: '/guide/scripting' },
            { text: '物理与 3D 玩法', link: '/guide/physics' },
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
            { text: 'Lua API 参考', link: '/reference/lua-api' },
            { text: '功能特性一览', link: '/reference/features' },
            { text: '引擎对比', link: '/reference/compare' },
            { text: '常见问题', link: '/reference/faq' },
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
      message: '基于 Apache-2.0 许可证发布（引擎本体）。第三方组件许可证见随包 THIRD_PARTY_LICENSES.md。',
      copyright: 'Copyright © 2026 DSEngine',
    },
  },
})
