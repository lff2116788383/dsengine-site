# 什么是 DSEngine

DSEngine 是一个**跨平台 C++20 游戏引擎**，同时面向 3D 与 2D 项目。它用 CMake 组织构建，
把四后端渲染、ECS、脚本、物理、音频、导航、可视化编辑器与一整套命令行工具链整合在一起，
目标是「从创建项目到分发成品」全流程可用。

当前版本：**0.1.0-alpha**。有效代码约 176,000 行（引擎 150K + 编辑器 26K），3.5 个月内由 3 人 + AI 协作完成。

## 设计取向

- **四后端渲染、不绑定单一图形 API**：渲染建立在 RHI 抽象之上，Vulkan / Direct3D 11 / OpenGL / WebGPU
  四套后端可按平台与环境选择，运行时自动回退。Web 端同时支持 WebGL2（GLES3.0 回退）和 WebGPU（桌面级 parity）。
- **GPU-Driven**：MultiDrawIndexedIndirect + Mega VAO + Hi-Z 遮挡剔除 + GPU 实例化，Compute Shader 驱动蒙皮/草地/头发。
- **数据驱动 ECS**：基于 entt 的实体组件系统，20+ 功能域的组件覆盖，强调组合与面向数据布局。
- **脚本优先迭代**：游戏逻辑可用 Lua 编写（862 个可见函数），热迭代而不必频繁重编 C++。自研 DSSL 着色器语言降低材质编写门槛。
- **可视化编辑器**：40+ 面板的 ImGui 编辑器，覆盖场景编辑、资产浏览、Shader Graph、可视化脚本、动画工具、AI Chat 集成。
- **工具链完整**：`dse` 命令行覆盖项目脚手架、构建出包与打包分发；提供可被 `find_package(DSEngine)` 集成的 SDK。

## 它包含什么

| 领域 | 采用方案 |
| --- | --- |
| 渲染 | 自研 RHI + Vulkan / D3D11 / OpenGL / WebGPU 四后端，Render Graph、22+ 渲染 Pass、Clustered Forward+、PBR + IBL、级联阴影、Bloom、TAA/FXAA、SSAO、SSR、DOF、体积雾/云、GPU-driven |
| 着色器 | 自研 DSSL 着色器语言 + GLSL→SPIR-V 编译链 + WGSL 手译路径 |
| ECS | [entt](https://github.com/skypjack/entt)，20+ 功能域组件（渲染/动画/物理/粒子/AI/地形/天气/布料/流体/断裂/载具等） |
| 脚本 | Lua 5.4 + [sol2](https://github.com/ThePhD/sol2)，41 个绑定文件、862 个可见函数 |
| 物理 3D | [Jolt](https://github.com/jrouwe/JoltPhysics)（默认）/ PhysX（可选，互斥） |
| 物理 2D | [Box2D](https://box2d.org/) |
| 3D 玩法 | 布料、流体、软体、绳索、断裂、布娃娃、车辆、浮力、草地、头发、地形、昼夜循环、天气/积雪 |
| 音频 | [miniaudio](https://miniaud.io/) + DSP 效果链 + 混音总线 |
| 文本/字体 | [FreeType](https://freetype.org/) |
| 编辑器 | [Dear ImGui](https://github.com/ocornut/imgui) + ImGuizmo，40+ 面板（层级/检查器/资产浏览器/Shader Graph/Visual Script/动画状态机/时间线/重定向/AI Chat/Build Game 等） |
| 网络 | GameNetworkingSockets、IXWebSocket、protobuf、libsodium（实验性，默认 OFF） |
| 寻路 | [Recast & Detour](https://github.com/recastnavigation/recastnavigation) |
| 数学 | [GLM](https://github.com/g-truc/glm) |
| 平台 | Windows（主力）、Web/WASM（WebGL2 + WebGPU）、Android |

## 适合谁

- 想用一套 C++ 引擎覆盖 3D/2D，并且希望**自己掌控渲染后端**的开发者；
- 喜欢 **ECS + 脚本** 工作流、追求逻辑快速迭代的小团队或个人；
- 需要**命令行一条龙**从建项目到出包分发的场景；
- 需要 **Web 端发布**（WebGL2 + WebGPU 双后端）的游戏项目。

> 提示：alpha 阶段 API 仍可能调整，部分子系统深度参差。建议关注[路线图](/reference/roadmap)了解收敛方向。

下一步 → [快速开始](/guide/getting-started)
