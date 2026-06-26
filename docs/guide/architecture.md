# 整体架构

DSEngine 自底向上分为：**平台层 → RHI → 渲染与子系统 → ECS/场景 → 脚本/编辑器/工具链**。

```
┌─────────────────────────────────────────────────────────────────────┐
│  工具链：dse CLI（new / build / dist）· 编辑器（ImGui，40+ 面板）      │
├─────────────────────────────────────────────────────────────────────┤
│  脚本：Lua 5.4 (sol2, 862 函数)  │  DSSL 材质  │  资产管线 (.bun)    │
├─────────────────────────────────────────────────────────────────────┤
│  ECS (entt) · 场景 · 动画状态机 · 物理(Jolt/Box2D) · 音频 · 导航     │
│  3D 玩法：布料 · 流体 · 软体 · 绳索 · 断裂 · 布娃娃 · 载具 · 浮力      │
│  地形 · 草地 · 树木 · 头发 · 昼夜 · 天气 · 积雪 · 浮动原点              │
├─────────────────────────────────────────────────────────────────────┤
│  渲染：Render Graph · 22+ Pass · Clustered Forward+ · GPU-Driven   │
│  PBR+IBL · CSM · Bloom · TAA · SSAO · SSR · DOF · 体积雾/云 · 水面  │
├─────────────────────────────────────────────────────────────────────┤
│  RHI 抽象：RhiDevice / CommandBuffer                                │
│     ├─ Vulkan   ├─ Direct3D 11   ├─ OpenGL   └─ WebGPU              │
├─────────────────────────────────────────────────────────────────────┤
│  平台层：窗口 (GLFW) · 文件系统/VFS · 输入 · 时间 · JobSystem         │
└─────────────────────────────────────────────────────────────────────┘
```

## 核心服务

所有核心服务通过 **ServiceLocator** 注册和获取，生命周期由 **EngineInstance** 统一管理。
禁止新增不受控的全局单例。核心服务包括：

- **World**（ECS 实体世界，基于 EnTT，支持多实例）
- **EventBus**（事件驱动通信）
- **JobSystem**（多线程任务调度，支持 Emscripten pthreads）
- **FramePipeline**（帧流水线，集成物理/脚本/渲染/场景管理）
- **RuntimeUpdateGraph**（基于图的更新调度，支持 fixed update）

## RHI 与渲染

渲染建立在 **RHI 抽象**之上：上层通过 `RhiDevice` 创建资源、用 `CommandBuffer` 录制绘制，
底层由四套后端各自实现。后端选择在编译期可配置，运行时自动回退。

渲染层之上提供 Render Graph（DAG 渲染图）、22+ 内置 Pass、Clustered Forward+ 光照、
PBR + IBL、级联阴影、GPU-Driven 管线、Compute Shader 蒙皮/草地/头发等。

Web 端同时支持 WebGL2（GLES3.0 回退）和 WebGPU（桌面级 parity），
WebGPU 后端已实现 CSM 阴影、Bloom、Deferred Shading、GPU-Driven 全链路。

## ECS 与场景

实体–组件–系统基于 [entt](https://github.com/skypjack/entt)。游戏对象由组件组合而成，
系统遍历组件视图执行逻辑，数据布局对缓存与并行友好。20+ 功能域的组件覆盖
渲染/动画/物理/粒子/AI/地形/天气/布料/流体/断裂/载具等。

场景管理支持 Octree/QuadTree 空间分区、场景过渡、子场景、序列化/反序列化、浮动原点（大世界）。

## 脚本

游戏逻辑可用 Lua 编写，经 [sol2](https://github.com/ThePhD/sol2) 绑定到引擎 API。
41 个绑定文件按功能域拆分，14 个 `.gen.cpp` 自动生成。脚本与资产可一起打进运行时 bundle。

## 编辑器

ImGui 驱动的 40+ 面板编辑器，覆盖：
- 核心编辑：场景层级、属性检查器、视口、资产浏览器
- 高级工具：Shader Graph、Visual Script、动画状态机/时间线/重定向
- 工程能力：Build Game（异步构建 + 多平台 + 加密打包）、项目管理、插件系统
- AI 集成：AI Chat 面板（@mention 上下文注入、多 Agent 支持）
- 自动化：WebSocket Control Server（JSON-RPC 2.0）

## 资产管线

`dse build` 会把项目资产打包为 `game.bun`（可挂载、可 AES-128-CTR 加密），
并生成 `game.dsmanifest` 描述启动参数；运行时据此挂载并加载。

自定义格式：`.dmesh`（网格）、`.dmat`（材质）、`.dpak`（包）、`.bun`（bundle）。
流式加载管理器支持按需加载。

## 模块化现状（坦诚说明）

- 当前整个 `engine/` 编译进单一引擎库，目录上的「模块划分」是约定而非编译期边界。
- Gameplay3D 已静态编入 `dse_engine`，不按旧 DLL 模块思路设计。
- RHI 接口偏「中层」，`CommandBuffer` 暴露了一些引擎级绘制概念（精灵批次、天空盒等）。
- 这些属于可演进的工程取舍，不影响当前的端到端可用性；后续会朝更清晰的分层收敛。

下一步 → [渲染（四后端 RHI）](/guide/rendering)
