# 功能特性一览

按子系统罗列 DSEngine 目前具备的能力。alpha 阶段各子系统深度参差，本表用于全局了解广度。

## 渲染

- RHI 抽象 + Vulkan / Direct3D 11 / OpenGL 三后端
- Render Graph（渲染图）
- Clustered 光照
- 全局光照 / 反射探针（GI / reflection probe）
- Hi-Z 遮挡剔除
- 骨骼蒙皮 / 形变（morph）/ 毛发
- GPU-driven 管线
- 软件 OpenGL（llvmpipe）兜底，覆盖无独显环境

## 着色器与资产

- 自研 DSSL 着色器语言
- 资产打包（bundle / `game.bun`，可挂载、可加密）

## 游戏框架

- entt ECS（实体–组件–系统）
- Lua 脚本（sol2 绑定）
- 场景与运行时清单（manifest）

## 物理

- Jolt（3D）、Box2D（2D）、PhysX（可选）
- 刚体、碰撞、射线/形状查询

## 其他子系统

- 音频：miniaudio
- 字体/文本：FreeType
- UI / 编辑器：Dear ImGui 驱动的编辑器
- 网络：GameNetworkingSockets、IXWebSocket、protobuf、libsodium
- 寻路：Recast & Detour
- 数学：GLM

## 工具链与分发

- `dse` CLI：new / build / dist
- 可被 `find_package(DSEngine)` 集成的 SDK
- 预编译工具包 + 游戏导出模板
- 随包第三方许可证聚合 + app-local 运行时 + 发行前依赖审计

## 质量

- 2,200+ 项单元测试（GoogleTest）
- SDK → 下游消费工程 → 构建运行的端到端验证脚本

> 本页描述「具备/可用」，不代表每项都已达到生产级深度。深度收敛见[路线图](/reference/roadmap)。
