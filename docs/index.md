---
layout: home

hero:
  name: DSEngine
  text: 跨平台 C++ 游戏引擎
  tagline: 四后端渲染 · GPU-Driven · ECS · Lua 脚本 · 可视化编辑器。从创建项目到分发成品，全流程可用。
  image:
    src: /logo.svg
    alt: DSEngine
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 下载引擎
      link: /download
    - theme: alt
      text: 什么是 DSEngine？
      link: /guide/what-is-dsengine
    - theme: alt
      text: 引擎对比
      link: /reference/compare

features:
  - icon: 🎨
    title: 四后端 RHI 渲染
    details: Vulkan / Direct3D 11 / OpenGL / WebGPU 四套后端统一抽象，运行时自动回退。内置 Render Graph、22+ 渲染 Pass、Clustered Forward+ 光照。
  - icon: ⚡
    title: GPU-Driven 管线
    details: MultiDrawIndexedIndirect + Mega VAO + Hi-Z 遮挡剔除。Compute Shader 驱动蒙皮、草地风场与头发物理。
  - icon: 🧩
    title: 数据驱动 ECS
    details: 基于 entt 的实体组件系统，20+ 功能域组件覆盖。组合优于继承，面向数据布局。
  - icon: 📜
    title: Lua 脚本 + DSSL
    details: 862 个 Lua 绑定函数，逻辑热迭代。自研 DSSL 着色器语言降低材质编写门槛。
  - icon: 🧱
    title: 全面的物理与玩法
    details: Jolt 3D + Box2D 2D。布料、流体、软体、绳索、布娃娃、车辆、浮力、断裂——20+ 子系统开箱即用。
  - icon: 🖥️
    title: 可视化编辑器
    details: ImGui 驱动的 40+ 面板：场景层级、属性检查器、Shader Graph、可视化脚本、动画状态机、AI Chat 集成。
  - icon: 🌐
    title: 四平台覆盖
    details: Windows 桌面（主力）、Web/WASM（WebGL2 + WebGPU）、Android。同一套代码，多端发布。
  - icon: 📦
    title: 可分发 SDK + CLI
    details: find_package(DSEngine) 即可集成。dse new / build / dist 命令行一把梭，一键出包。
---

<!-- 引擎规模统计 -->
<div class="ds-stats">
  <div class="ds-stat">
    <div class="value">176K+</div>
    <div class="label">有效代码行</div>
  </div>
  <div class="ds-stat">
    <div class="value">22+</div>
    <div class="label">渲染 Pass</div>
  </div>
  <div class="ds-stat">
    <div class="value">862</div>
    <div class="label">Lua 绑定函数</div>
  </div>
  <div class="ds-stat">
    <div class="value">40+</div>
    <div class="label">编辑器面板</div>
  </div>
  <div class="ds-stat">
    <div class="value">3</div>
    <div class="label">目标平台</div>
  </div>
</div>

<!-- 一分钟上手 -->
<div style="max-width: 960px; margin: 0 auto 64px; padding: 0 24px;">

## 一分钟上手

```bash
# 1) 下载预编译工具包，解压后把目录加入 PATH
dse new lua MyGame            # 生成项目骨架
dse build MyGame --out dist   # 出包：exe + game.bun + manifest，双击即玩
dse dist --target win --in dist   # 打成可分发 zip
```

::: tip 开箱即用
工具包随附 app-local 运行时 DLL，目标机器无需预装 VC++ Redistributable 即可运行。
:::

</div>

<!-- 作品展示 -->
<div class="ds-showcase">

## 引擎能力展示

<div class="ds-showcase-grid">
  <div class="ds-showcase-card">
    <div class="thumb" style="background: linear-gradient(135deg, #1a1a4e 0%, #0f0c29 50%, #24243e 100%); display: flex; flex-direction: column; gap: 8px;">
      <span style="font-size: 2.5rem;">🎮</span>
      <span style="font-size: 0.8rem; color: rgba(255,255,255,0.5);">3D 渲染管线</span>
    </div>
    <div class="info">
      <h3>PBR + IBL 实时渲染</h3>
      <p>Clustered Forward+ 光照、级联阴影、SSAO、SSR、体积雾/云、Bloom、TAA——完整 AAA 级渲染管线。</p>
    </div>
  </div>
  <div class="ds-showcase-card">
    <div class="thumb" style="background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%); display: flex; flex-direction: column; gap: 8px;">
      <span style="font-size: 2.5rem;">🌊</span>
      <span style="font-size: 0.8rem; color: rgba(255,255,255,0.5);">物理模拟</span>
    </div>
    <div class="info">
      <h3>布料 · 流体 · 软体 · 断裂</h3>
      <p>Jolt 物理引擎驱动，20+ 玩法子系统开箱即用。布娃娃、车辆、浮力、绳索、积雪全覆盖。</p>
    </div>
  </div>
  <div class="ds-showcase-card">
    <div class="thumb" style="background: linear-gradient(135deg, #141e30 0%, #243b55 100%); display: flex; flex-direction: column; gap: 8px;">
      <span style="font-size: 2.5rem;">🖥️</span>
      <span style="font-size: 0.8rem; color: rgba(255,255,255,0.5);">可视化编辑器</span>
    </div>
    <div class="info">
      <h3>ImGui 编辑器 · 40+ 面板</h3>
      <p>场景层级、属性检查器、资产浏览器、Shader Graph、可视化脚本、动画工具、AI Chat 集成。</p>
    </div>
  </div>
</div>

</div>

<!-- 社区入口 -->
<div class="ds-community">

## 加入社区

<p>与开发者交流、获取帮助、参与引擎建设</p>

<div class="ds-community-links">
  <a class="ds-community-link" href="https://github.com/lff2116788383/DSEngine" target="_blank" rel="noopener">
    <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
    GitHub
  </a>
  <a class="ds-community-link" href="https://github.com/lff2116788383/DSEngine/discussions" target="_blank" rel="noopener">
    <svg viewBox="0 0 16 16" fill="currentColor"><path d="M1.5 2.75a.25.25 0 01.25-.25h8.5a.25.25 0 01.25.25v5.5a.25.25 0 01-.25.25h-3.5a.75.75 0 00-.53.22L3.5 11.44V9.25a.75.75 0 00-.75-.75h-1a.25.25 0 01-.25-.25v-5.5zM1.75 1A1.75 1.75 0 000 2.75v5.5C0 9.216.784 10 1.75 10H2v1.543a1.457 1.457 0 002.487 1.03L7.061 10h3.189A1.75 1.75 0 0012 8.25v-5.5A1.75 1.75 0 0010.25 1h-8.5zM14.5 4.75a.25.25 0 00-.25-.25h-.5a.75.75 0 010-1.5h.5c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0114.25 12H14v1.543a1.457 1.457 0 01-2.487 1.03L9.22 12.28a.75.75 0 011.06-1.06l2.22 2.22v-2.19a.75.75 0 01.75-.75h1a.25.25 0 00.25-.25v-5.5z"/></svg>
    Discussions
  </a>
  <a class="ds-community-link" href="/reference/faq">
    <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm6.5-.25A.75.75 0 017.25 7h1a.75.75 0 01.75.75v2.75h.25a.75.75 0 010 1.5h-2a.75.75 0 010-1.5h.25V8.5h-.25a.75.75 0 01-.75-.75zM8 6a1 1 0 100-2 1 1 0 000 2z"/></svg>
    常见问题
  </a>
  <a class="ds-community-link" href="/about">
    <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 110 16A8 8 0 018 0zM1.5 8a6.5 6.5 0 1013 0 6.5 6.5 0 00-13 0zm7.25-3.25v2.992l2.028.812a.75.75 0 01-.557 1.392l-2.5-1A.751.751 0 017 8.25v-3.5a.75.75 0 011.5 0z"/></svg>
    关于我们
  </a>
</div>

</div>

<!-- 版本信息 -->
<div style="max-width: 960px; margin: 0 auto 48px; padding: 0 24px; text-align: center;">

> DSEngine 目前为 **0.1.0-alpha**。核心渲染管线已成熟，部分子系统仍在持续打磨。
> 查看 [路线图](/reference/roadmap) 了解收敛方向，[更新日志](/reference/changelog) 了解最新变更。

</div>
