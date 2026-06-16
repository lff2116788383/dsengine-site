# 更新日志

本页记录对外可见的版本变更。详细提交历史见代码仓库。

## 0.1.0-alpha

首个公开 alpha。引擎、编辑器、工具链与可分发 SDK 已端到端跑通。

亮点：

- 多后端 RHI 渲染（Vulkan / D3D11 / OpenGL）与进阶渲染能力（render graph、clustered 光照、GI/探针、Hi-Z、蒙皮/形变/毛发、GPU-driven）
- entt ECS + Lua（sol2）脚本
- 物理（Jolt / Box2D，PhysX 可选）、音频、网络、寻路、字体、ImGui 编辑器
- `dse` CLI：new / build / dist
- 可被 `find_package` 集成的 SDK、预编译工具包、游戏导出模板
- 发布合规与可运行性：随包第三方许可证聚合、app-local VC++ 运行时、发行前依赖审计
- 2,200+ 项单元测试通过

> 后续版本变更会在此追加。
