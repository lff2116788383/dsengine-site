---
layout: home

hero:
  name: DSEngine
  text: 跨平台 C++ 游戏引擎
  tagline: 多后端渲染 · 数据驱动 ECS · Lua 脚本 · 一条龙工具链
  image:
    src: /logo.svg
    alt: DSEngine
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 下载
      link: /download
    - theme: alt
      text: 什么是 DSEngine
      link: /guide/what-is-dsengine
    - theme: alt
      text: 文档索引
      link: /reference/

features:
  - icon: 🎨
    title: 多后端 RHI 渲染
    details: Vulkan / Direct3D 11 / OpenGL 三套后端统一在 RHI 抽象之下。内置 render graph、clustered 光照、GI/反射探针、Hi-Z 遮挡剔除、骨骼/形变/毛发蒙皮与 GPU-driven 管线。
  - icon: 🧩
    title: 数据驱动 ECS
    details: 基于 entt 的实体组件系统，组合优于继承、面向数据布局，天然适配大规模场景与并行处理。
  - icon: 📜
    title: Lua 脚本
    details: 通过 sol2 把引擎 API 暴露给 Lua，逻辑热迭代，不必每次改动都重编 C++。
  - icon: 🧱
    title: 多后端物理
    details: 3D 使用 Jolt、2D 使用 Box2D（PhysX 可选）。刚体、碰撞、射线检测开箱即用。
  - icon: 🛠️
    title: 自研着色器与资产管线
    details: DSSL 着色器语言 + 资产打包（bundle），把素材编译进可挂载、可加密的运行时包。
  - icon: ⌨️
    title: 一条龙 CLI
    details: dse new / build / dist —— 从创建项目骨架、构建出包到打成可分发模板，命令行一把梭。
  - icon: 🌐
    title: 跨平台
    details: Windows 桌面、Web/WASM、Android。同一套代码，多端发布。
  - icon: 📦
    title: 可分发 SDK
    details: find_package(DSEngine) 即可集成；提供预编译工具包与导出模板，随包附带 app-local 运行时，开箱即用。
---

<div style="max-width: 960px; margin: 56px auto 0; padding: 0 24px;">

## 一分钟上手

```bash
# 1) 下载预编译工具包，解压后把目录加入 PATH（或在目录内执行）
dse new lua MyGame            # 生成项目骨架
dse build MyGame --out dist   # 出包：exe + game.bun + manifest，双击即玩
dse dist --target win --in dist   # 打成可分发 zip（Export Template）
```

> DSEngine 目前为 **0.1.0-alpha**：引擎、编辑器、工具链与可分发 SDK 已端到端跑通，
> 2,900+ 项单元测试用例（223 个测试文件，Google Test）全部通过。功能广度已接近完整，部分子系统仍在持续打磨。

</div>
