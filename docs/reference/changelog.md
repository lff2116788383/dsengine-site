# 更新日志

本页记录对外可见的版本变更。详细提交历史见代码仓库。

## 0.1.0-alpha（2026-06-15）

首个公开 alpha。引擎、编辑器、工具链与可分发 SDK 已端到端跑通。

### 渲染

- **四后端 RHI**：Vulkan / Direct3D 11 / OpenGL / WebGPU，运行时自动回退
- **22+ 内置渲染 Pass**：PreZ、CSM 级联阴影、Spot/Point 阴影、PBR + IBL、Clustered Forward+、Bloom（5 级 mip + compute）、TAA/FXAA、Auto Exposure、SSAO、Contact Shadow、SSR、DOF、Motion Blur、Light Shaft、Volumetric Fog/Cloud、WBOIT、Water、Outline、Decal、Hi-Z Build
- **GPU-Driven 渲染**：MultiDrawIndexedIndirect + Mega VAO + Hi-Z 遮挡剔除 + GPU 实例化
- **Render Graph**：DAG 渲染图，声明式 Pass 注册，自动拓扑排序与资源依赖推断
- **Compute Shader**：蒙皮（4-pass）、草地风场、头发物理（Verlet 积分）、Bloom compute、Hi-Z 金字塔
- **DDGI**：动态漫反射全局光照（实验性）

### Web 端

- **WebGL2**（GLES3.0）回退路径 + **WebGPU** 桌面级 parity 双后端
- WebGPU 已实现：CSM 阴影、Spot/Point 阴影、HDR Bloom、Deferred Shading、GPU-Driven、HDR/IBL/WBOIT、Compute 基础设施
- 离屏像素回读 harness 验证体系

### ECS 与玩法

- entt ECS + 20+ 功能域组件
- 20+ 3D 玩法子系统：动画状态机/层混合、IK/Foot IK、布料、流体、软体、绳索、断裂、布娃娃、载具、浮力、草地、树木、头发、地形、昼夜循环、天气、积雪、LOD、浮动原点

### 脚本

- Lua 5.4 + sol2 绑定，41 个绑定文件、862 个可见函数、14 个自动生成绑定
- 自研 DSSL 着色器语言

### 编辑器

- ImGui 驱动的 40+ 面板编辑器
- Shader Graph（节点图）、Visual Script（蓝图→Lua 编译）
- 动画状态机编辑器、时间线、重定向、曲线编辑器
- AI Chat 集成（@mention、多 Agent、DPAPI 密钥加密）
- Build Game（异步构建 + 多平台 + 加密打包）
- WebSocket Control Server（JSON-RPC 2.0）

### 物理与音频

- Jolt（3D，默认）/ PhysX（可选，互斥）/ Box2D（2D）
- miniaudio + DSP 效果链 + 混音总线 + 3D 空间音频

### 工具链与分发

- `dse` CLI：new / build / dist
- 可被 `find_package` 集成的 SDK、预编译工具包、游戏导出模板
- 第三方许可证聚合、app-local VC++ 运行时、发行前依赖审计
- 着色器编译器（`dse_shader_compiler`）、DSSL 编译器、AssetBuilder

### 质量

- 50,000+ 行 GoogleTest（249 个测试文件，unit / integration / smoke 三层）
- 像素级渲染验证（离屏回读 + 基线比较，三后端覆盖）
- SDK → 消费工程 → 构建运行的端到端验证

> 后续版本变更会在此追加。
