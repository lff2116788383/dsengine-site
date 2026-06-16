# 什么是 DSEngine

DSEngine 是一个**跨平台 C++ 游戏引擎**，同时面向 3D 与 2D 项目。它用 CMake 组织构建，
把渲染、ECS、脚本、物理、音频、网络、导航、UI/编辑器与一整套命令行工具链整合在一起，
目标是「从创建项目到分发成品」全流程可用。

当前版本：**0.1.0-alpha**。

## 设计取向

- **多后端、不绑定单一图形 API**：渲染建立在 RHI 抽象之上，Vulkan / Direct3D 11 / OpenGL
  三套后端可按平台与环境选择，便于覆盖不同硬件与系统。
- **数据驱动**：实体–组件–系统（ECS）作为场景与逻辑的组织方式，强调组合与面向数据布局。
- **脚本优先迭代**：游戏逻辑可用 Lua 编写，热迭代而不必频繁重编 C++。
- **工具链完整**：`dse` 命令行覆盖项目脚手架、构建出包与打包分发；并提供可被
  `find_package(DSEngine)` 集成的 SDK 与导出模板。

## 它包含什么

| 领域 | 采用方案 |
| --- | --- |
| 渲染 | 自研 RHI + Vulkan / D3D11 / OpenGL 后端，render graph、clustered 光照、GI/反射探针、Hi-Z、蒙皮/形变/毛发、GPU-driven |
| 着色器 | 自研 DSSL 着色器语言与资产管线 |
| ECS | [entt](https://github.com/skypjack/entt) |
| 脚本 | Lua + [sol2](https://github.com/ThePhD/sol2) |
| 物理 | [Jolt](https://github.com/jrouwe/JoltPhysics)（3D）、[Box2D](https://box2d.org/)（2D）、PhysX（可选） |
| 音频 | [miniaudio](https://miniaud.io/) |
| 文本/字体 | [FreeType](https://freetype.org/) |
| UI / 编辑器 | [Dear ImGui](https://github.com/ocornut/imgui) 驱动的编辑器 |
| 网络 | GameNetworkingSockets、IXWebSocket、protobuf、libsodium |
| 寻路 | [Recast & Detour](https://github.com/recastnavigation/recastnavigation) |
| 数学 | [GLM](https://github.com/g-truc/glm) |
| 平台 | Windows、Web/WASM、Android |

## 适合谁

- 想用一套 C++ 引擎覆盖 3D/2D，并且希望**自己掌控渲染后端**的开发者；
- 喜欢 **ECS + 脚本** 工作流、追求逻辑快速迭代的小团队或个人；
- 需要**命令行一条龙**从建项目到出包分发的场景。

> 提示：alpha 阶段 API 仍可能调整，部分子系统深度参差。建议关注[路线图](/reference/roadmap)了解收敛方向。

下一步 → [快速开始](/guide/getting-started)
