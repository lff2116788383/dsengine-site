# 常见问题

## 基础

<details class="ds-faq-item">
<summary>DSEngine 是什么？</summary>
<div class="faq-answer">

DSEngine 是一个跨平台 C++20 游戏引擎，同时面向 3D 与 2D 项目。它用 CMake 组织构建，把四后端渲染、ECS、脚本、物理、音频、导航、可视化编辑器与一整套命令行工具链整合在一起，目标是「从创建项目到分发成品」全流程可用。

</div>
</details>

<details class="ds-faq-item">
<summary>DSEngine 是免费的吗？</summary>
<div class="faq-answer">

是的。DSEngine 引擎本体基于 Apache-2.0 许可证开源，可免费用于个人和商业项目。第三方组件许可证见随包 `THIRD_PARTY_LICENSES.md`。

</div>
</details>

<details class="ds-faq-item">
<summary>DSEngine 适合什么规模的项目？</summary>
<div class="faq-answer">

DSEngine 目前处于 alpha 阶段，适合独立开发者和小团队的中小型项目。引擎的渲染管线已相当成熟（22+ Pass、GPU-Driven），但部分子系统深度参差。建议先评估你的项目需求是否在引擎已成熟的能力范围内。

</div>
</details>

## 安装与构建

<details class="ds-faq-item">
<summary>我需要安装什么才能使用 DSEngine？</summary>
<div class="faq-answer">

**使用预编译工具包（推荐）：** 只需下载工具包 zip，解压后即可使用。工具包随附 app-local 运行时 DLL，无需预装 VC++ Redistributable。

**从源码构建：** 需要 CMake ≥ 3.20、支持 C++20 的编译器（Windows 上为 VS 2022 / Build Tools）。启用 Vulkan 后端需额外安装 Vulkan SDK。

</div>
</details>

<details class="ds-faq-item">
<summary>为什么首次启动报 `Failed to create GLFW window`？</summary>
<div class="faq-answer">

这通常发生在无独显环境（远程桌面 / 虚拟机）。解决方案：

1. 用仓库的 `scripts/setup_swgl.ps1` 部署软件 OpenGL
2. 然后使用 `dse build --with-swgl` 构建

</div>
</details>

<details class="ds-faq-item">
<summary>克隆仓库时需要注意什么？</summary>
<div class="faq-answer">

仓库使用 git submodule 管理第三方依赖，克隆时务必带 `--recursive`：

```bash
git clone --recursive https://github.com/lff2116788383/DSEngine.git
```

如果已克隆但忘记带 `--recursive`，可以执行：

```bash
git submodule update --init --recursive
```

</div>
</details>

## 渲染

<details class="ds-faq-item">
<summary>DSEngine 支持哪些图形 API？</summary>
<div class="faq-answer">

DSEngine 支持四套渲染后端：

| 后端 | 平台 | 说明 |
|------|------|------|
| Vulkan | Windows / Android | 主力后端 |
| Direct3D 11 | Windows | 稳定回退 |
| OpenGL | Windows / Web | 兼容性兜底 |
| WebGPU | Web | 桌面级 parity |

后端在编译期可配置，运行时自动回退（Vulkan → D3D11 → OpenGL）。

</div>
</details>

<details class="ds-faq-item">
<summary>Web 端支持哪些渲染后端？</summary>
<div class="faq-answer">

Web 端同时支持：
- **WebGL2**（GLES3.0 回退）
- **WebGPU**（桌面级 parity，已实现 CSM 阴影、Bloom、Deferred Shading、GPU-Driven 全链路）

</div>
</details>

## 脚本

<details class="ds-faq-item">
<summary>必须用 Lua 写游戏逻辑吗？</summary>
<div class="faq-answer">

不是必须的。Lua 脚本是为了快速迭代而提供的便利层。你也可以直接用 C++ 编写游戏逻辑，通过 `find_package(DSEngine)` 集成引擎 SDK。

862 个 Lua 绑定函数覆盖了引擎的主要 API，适合原型开发和逻辑热迭代。

</div>
</details>

<details class="ds-faq-item">
<summary>DSSL 是什么？</summary>
<div class="faq-answer">

DSSL（DSEngine Shading Script Language）是自研的着色器语言，基于 Lua DSL 实现，旨在降低材质编写的门槛。它通过 `dse_shader_compiler` 编译为 GLSL → SPIR-V，Web 端手译 WGSL。

</div>
</details>

## 物理

<details class="ds-faq-item">
<summary>DSEngine 用什么物理引擎？</summary>
<div class="faq-answer">

- **3D 物理：** Jolt Physics（默认）/ PhysX（可选，互斥，需单独授权复核）
- **2D 物理：** Box2D

此外引擎内置了 20+ 玩法子系统：布料、流体、软体、绳索、布娃娃、车辆、浮力、断裂破坏等。

</div>
</details>

## 编辑器

<details class="ds-faq-item">
<summary>编辑器是什么技术栈？</summary>
<div class="faq-answer">

编辑器基于 Dear ImGui 构建，提供 40+ 面板。ImGui 是一个轻量级的即时模式 GUI 库，渲染开销低，与引擎深度集成。

核心面板包括：场景层级、属性检查器、资产浏览器、视口。高级工具包括：Shader Graph、可视化脚本、动画状态机/时间线/重定向、AI Chat 集成。

</div>
</details>

## 分发

<details class="ds-faq-item">
<summary>如何打包游戏分发给玩家？</summary>
<div class="faq-answer">

使用 `dse dist` 命令：

```bash
dse dist --target win --in dist   # 生成可分发 zip（Export Template）
```

导出的游戏包含 exe + `game.bun`（资产包）+ `game.dsmanifest`，双击即可运行。工具包随附 app-local 运行时 DLL，目标机器无需预装 VC++ Redistributable。

</div>
</details>

<details class="ds-faq-item">
<summary>游戏资产可以加密吗？</summary>
<div class="faq-answer">

可以。`game.bun` 支持 AES-128-CTR 加密，在构建时配置加密选项即可。

</div>
</details>
