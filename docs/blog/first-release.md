# DSEngine 0.1.0-alpha 发布

<div class="ds-blog-item" style="border: none; padding: 0 0 16px;">
  <div class="date">2026-06-26 · 版本发布</div>
</div>

我们很高兴地宣布 **DSEngine 0.1.0-alpha** 正式发布。这是 DSEngine 的首个公开版本。

## 什么是 DSEngine

DSEngine 是一个跨平台 C++20 游戏引擎，同时面向 3D 与 2D 项目。它用 CMake 组织构建，把四后端渲染、ECS、脚本、物理、音频、导航、可视化编辑器与一整套命令行工具链整合在一起。

## 核心能力

### 四后端渲染

渲染建立在 RHI 抽象之上，Vulkan / Direct3D 11 / OpenGL / WebGPU 四套后端可按平台与环境选择，运行时自动回退。

内置 22+ 渲染 Pass，包括 Clustered Forward+ 光照、级联阴影、PBR + IBL、Bloom、TAA、SSAO、SSR、DOF、体积雾/云等。

### GPU-Driven 管线

MultiDrawIndexedIndirect + Mega VAO + Hi-Z 遮挡剔除 + GPU 实例化。Compute Shader 驱动蒙皮、草地风场与头发物理。

### 数据驱动 ECS

基于 entt 的实体组件系统，20+ 功能域组件覆盖渲染、动画、物理、粒子、AI、地形、天气等。

### Lua 脚本

通过 sol2 把引擎 API 暴露给 Lua，862 个可见函数、41 个绑定文件。游戏逻辑可用 Lua 编写，热迭代而不必频繁重编 C++。

### 可视化编辑器

ImGui 驱动的 40+ 面板编辑器，覆盖场景编辑、资产浏览、Shader Graph、可视化脚本、动画工具、AI Chat 集成。

### 命令行工具链

```bash
dse new lua MyGame            # 生成项目骨架
dse build MyGame --out dist   # 构建出包
dse dist --target win --in dist   # 打成可分发 zip
```

## 引擎规模

| 指标 | 数据 |
|------|------|
| 有效代码行 | 176,000+ |
| C++ 源文件 | 1,010 个 |
| 渲染 Pass | 22+ 个 |
| Lua 绑定 | 862 个函数 |
| 编辑器面板 | 40+ 个 |
| 平台 | Windows / Web / Android |

## 获取 DSEngine

前往 [下载页面](/download) 获取预编译工具包，或从 [GitHub](https://github.com/lff2116788383/DSEngine) 克隆源码构建。

## 下一步

查看 [路线图](/reference/roadmap) 了解后续计划。欢迎在 [GitHub Discussions](https://github.com/lff2116788383/DSEngine/discussions) 反馈与交流。
