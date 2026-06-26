# 关于 DSEngine

## 项目背景

DSEngine 由 3 位开发者在 3.5 个月内与 AI 协作完成。有效代码约 176,000 行（引擎 150K + 编辑器 26K），涵盖渲染、物理、脚本、编辑器、工具链等完整游戏引擎能力。

## 设计理念

- **四后端渲染，不绑定单一图形 API**：渲染建立在 RHI 抽象之上，运行时自动回退
- **数据驱动 ECS**：组合优于继承，面向数据布局
- **脚本优先迭代**：Lua 热迭代，不必频繁重编 C++
- **工具链完整**：从创建项目到分发成品，命令行一把梭
- **坦诚透明**：alpha 阶段各子系统深度参差，文档如实说明

## 技术选型

| 领域 | 采用方案 |
|------|----------|
| 构建系统 | CMake |
| ECS | entt |
| 脚本 | Lua 5.4 + sol2 |
| 物理 3D | Jolt Physics / PhysX（可选） |
| 物理 2D | Box2D |
| 音频 | miniaudio |
| 字体 | FreeType |
| 编辑器 | Dear ImGui + ImGuizmo |
| 寻路 | Recast & Detour |
| 数学 | GLM |
| 网络 | GameNetworkingSockets（实验性） |

## 开源协议

DSEngine 引擎本体基于 **Apache-2.0 许可证** 开源，可免费用于个人和商业项目。

第三方组件许可证见随包 `THIRD_PARTY_LICENSES.md`。

## 源码仓库

GitHub：[github.com/lff2116788383/DSEngine](https://github.com/lff2116788383/DSEngine)

## 联系方式

- GitHub Issues：提交 Bug 报告与功能请求
- GitHub Discussions：技术交流与问答
- 邮箱：dsengine@example.com

## 参与贡献

欢迎参与 DSEngine 的开发！

1. Fork 仓库
2. 创建功能分支
3. 提交 Pull Request
4. 参与 [Discussions](https://github.com/lff2116788383/DSEngine/discussions) 讨论

查看 [路线图](/reference/roadmap) 了解当前需要帮助的方向。
