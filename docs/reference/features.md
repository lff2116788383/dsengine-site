# 功能特性一览

按子系统罗列 DSEngine 目前具备的能力。alpha 阶段各子系统深度参差，本表用于全局了解广度。

::: tip 快速导航
想了解引擎整体定位？→ [什么是 DSEngine](/guide/what-is-dsengine) · 想和其他引擎对比？→ [引擎对比](/reference/compare)
:::

---

## 渲染管线

### RHI 与后端

- RHI 抽象（`RhiDevice` + `CommandBuffer`）+ **四后端**：Vulkan / Direct3D 11 / OpenGL / WebGPU
- 编译期可配置，运行时自动回退（Vulkan → D3D11 → OpenGL）
- Web 端双后端：WebGL2（GLES3.0 回退）+ WebGPU（桌面级 parity）
- 软件 OpenGL（llvmpipe）兜底，覆盖无独显环境

### Render Graph

- DAG 渲染图，声明式 Pass 注册（`.Read()/.Write()/.SetExecute()`）
- 自动拓扑排序、资源依赖推断、无用 Pass 剔除
- 瞬态 RenderTarget 管理

### 内置渲染 Pass（22+ 个）

| Pass | 说明 |
|------|------|
| PreZ | 深度预渲染 |
| CSM Shadow | 3 级级联阴影（per-cascade frustum-slice + atlas） |
| Spot / Point Shadow | 聚光灯 / 点光源阴影（cubemap 6 面） |
| Forward Scene | PBR 前向渲染 + GPU-driven 纹理桶绘制 |
| Clustered Forward+ | 面向大量动态光源的分簇着色 |
| Bloom | 5 级 mip 降采样 + compute/quad 双路径 + upsample 累加 |
| TAA | 时间抗锯齿（Halton jitter + 双缓冲历史 RT） |
| FXAA | 快速近似抗锯齿 |
| Auto Exposure | luminance histogram + adaptation |
| SSAO | 屏幕空间环境光遮蔽 |
| Contact Shadow | 屏幕空间接触阴影 ray march |
| SSR | 屏幕空间反射 |
| DOF | 景深（blur + 回写，bokeh 参数） |
| Motion Blur | 运动向量驱动的模糊 |
| Light Shaft | 体积光 ray march |
| Volumetric Fog | 高度指数雾 + Mie 散射 raymarch |
| Volumetric Cloud | 半分辨率云渲染 + upscale |
| WBOIT | 无序透明（accum + revealage + composite） |
| Water | Gerstner wave + 折射 + 多水面实例 |
| Outline | 深度/法线边缘检测描边 |
| Decal | 贴花渲染 + angle fade |
| Hi-Z Build | Compute shader Hi-Z 金字塔 + 遮挡剔除 |
| Present | 最终 blit 到 swapchain |

### GPU-Driven 渲染

- MultiDrawIndexedIndirect + Mega VAO
- Hi-Z 遮挡剔除（compute shader 金字塔 + 剔除 dispatch）
- GPU 实例化
- Compute Shader 蒙皮（4-pass）
- Compute Shader 草地风场
- Compute Shader 头发物理（Verlet 积分）

### 高级渲染

- PBR + IBL（基于图像的光照）
- DDGI 动态漫反射全局光照（实验性）
- 反射探针（reflection probe）
- 自定义材质系统（DSSL 着色器语言）

## 着色器与资产

- 自研 DSSL 着色器语言（Lua DSL，降低材质编写门槛）
- GLSL → SPIR-V 编译链（`dse_shader_compiler`），生成嵌入式 C++ 头文件
- WebGPU 手译 WGSL 路径
- 资产打包（bundle / `game.bun`，可挂载、可 AES-128-CTR 加密）
- 自定义格式：`.dmesh` / `.dmat` / `.dpak` / `.bun`
- 流式加载管理器
- DDS 解析、LUT 加载

## ECS 与游戏框架

- [entt](https://github.com/skypjack/entt) ECS（实体–组件–系统）
- **20+ 功能域组件**：
  - 2D：Sprite、Tilemap、Particle2D、Animation2D、Physics2D、UI、Script
  - 3D：MeshRenderer、Animator3D、AI、Sky、Particle3D、Physics3D、Cloth、Fluid、Fracture、Weather、Snow、TerrainTile、NavMesh、Tree
- ServiceLocator 依赖注入（替代全局单例，线程安全，支持运行时替换）
- EventBus 事件系统
- JobSystem 多线程任务调度
- RuntimeUpdateGraph 基于图的更新调度

## 3D 玩法子系统（20+）

| 子系统 | 说明 |
|--------|------|
| 动画状态机 | 状态 + 过渡 + 混合树 |
| 动画层混合 | 多动画层叠加 |
| IK 求解器 | 逆运动学 |
| Foot IK | 脚部 IK（地形适应） |
| 布料模拟 | 实时布料物理 |
| 流体模拟 | 流体发射器 + 粒子 |
| 软体物理 | 可变形体 |
| 绳索物理 | 绳索模拟 |
| 断裂破坏 | 物体断裂 |
| 布娃娃 | ragdoll 物理 |
| 载具 | 车辆物理 |
| 浮力 | 水面浮力模拟 |
| 草地系统 | GPU 草地 + 风场 |
| 树木系统 | 树木渲染 |
| 头发系统 | TressFX 风格毛发 |
| 地形系统 | 地形瓦片 + splat + LOD |
| 昼夜循环 | 自动日夜变化 |
| 天气系统 | 天气效果 |
| 积雪覆盖 | 雪覆盖效果 |
| LOD 系统 | 自动细节层级 |
| 视锥剔除 | CPU 视锥剔除 |
| 浮动原点 | 大世界坐标系统 |

## 物理

- **3D**：[Jolt](https://github.com/jrouwe/JoltPhysics)（默认）/ PhysX（可选，互斥，`DSE_ENABLE_PHYSX`）
- **2D**：[Box2D](https://box2d.org/)
- 刚体动力学（动态 / 静态 / 运动学）
- 碰撞检测与碰撞事件
- 射线 / 形状查询（raycast / shape cast）
- 角色控制器（character controller）
- 碰撞层与过滤
- 关节系统（铰链/弹簧/滑块等）
- 与 ECS 组件集成

## 脚本

- Lua 5.4 + [sol2](https://github.com/ThePhD/sol2) 绑定
- **41 个绑定文件**按功能域拆分，**862 个可见函数**
- 14 个 `.gen.cpp` 自动生成绑定（transform、mesh_renderer、camera3d 等）
- 热重载支持
- Lua REPL 控制台
- Lua 调试器（断点调试）

## 编辑器

- [Dear ImGui](https://github.com/ocornut/imgui) + ImGuizmo 驱动
- **40+ 面板**：
  - 核心：场景层级、属性检查器、视口（Scene/Game 双视口）、资产浏览器、控制台
  - 高级：Shader Graph（节点图）、Visual Script（蓝图→Lua 编译）、动画状态机编辑器、动画时间线、动画重定向、曲线编辑器
  - 调试：GPU Profiler、物理调试、音频面板、NavMesh 面板、流式加载面板
  - 工程：Build Game（异步构建 + 多平台 + 加密打包）、项目管理、插件系统、设置/偏好
  - AI：AI Chat 面板（@mention 上下文注入、多 Agent 支持、DPAPI 密钥加密）
  - 其他：多视口（4 相机）、选择描边、Undo/Redo（Command Pattern + 命令合并）、自动保存、崩溃处理
- WebSocket Control Server（JSON-RPC 2.0，供外部工具/Automation 控制编辑器）

## 其他子系统

- **音频**：[miniaudio](https://miniaud.io/) + DSP 效果链 + 混音总线 + 3D 空间音频
- **字体/文本**：[FreeType](https://freetype.org/) + CJK 支持
- **网络**：GameNetworkingSockets + IXWebSocket + protobuf + libsodium（实验性，默认 OFF）
- **HTTP**：异步 HTTP(S) 客户端（`DSE_ENABLE_HTTP`，默认 OFF）
- **寻路**：[Recast & Detour](https://github.com/recastnavigation/recastnavigation) NavMesh
- **数学**：[GLM](https://github.com/g-truc/glm)
- **场景管理**：Octree + QuadTree 空间分区、场景过渡、子场景、序列化/反序列化

## 工具链与分发

- `dse` CLI：new / build / dist
- 可被 `find_package(DSEngine)` 集成的 SDK
- 预编译工具包 + 游戏导出模板
- 随包第三方许可证聚合 + app-local 运行时 + 发行前依赖审计
- 着色器编译器（`dse_shader_compiler`）
- DSSL 编译器（`dse_dssl_compiler`）
- AssetBuilder 资产烘焙

## 质量

- 50,000+ 行 GoogleTest 测试代码（249 个测试文件）
- 三层测试架构：unit / integration / smoke
- 像素级渲染验证（离屏回读 + 基线比较）
- 三后端 RHI smoke 测试（GL / Vulkan / D3D11）
- SDK → 下游消费工程 → 构建运行的端到端验证脚本
- Lua 3D 演示回归（`tools/verify_lua_3d_demos.py`）

> 本页描述「具备/可用」，不代表每项都已达到生产级深度。深度收敛见[路线图](/reference/roadmap)。
