# 展示

使用 DSEngine 构建的项目与技术演示。

::: tip 提交你的项目
如果你用 DSEngine 做了项目，欢迎在 [GitHub Discussions](https://github.com/lff2116788383/DSEngine/discussions) 分享！
:::

## 内置技术演示

### PBR 渲染管线

四后端统一的 PBR + IBL 渲染，支持 Vulkan / D3D11 / OpenGL / WebGPU 运行时自动回退。

- Clustered Forward+ 多光源着色
- 3 级级联阴影（CSM）
- 环境光遮蔽（SSAO）与屏幕空间反射（SSR）
- 体积雾与体积云
- Bloom + TAA/FXAA 抗锯齿

### GPU-Driven 场景

- MultiDrawIndexedIndirect + Mega VAO 批量渲染
- Hi-Z 遮挡剔除（Compute Shader 金字塔）
- GPU 实例化与 Compute Shader 蒙皮
- 草地风场与头发物理模拟

### 物理与玩法演示

- 布料模拟（Verlet 积分）
- 流体粒子（SPH）
- 软体与绳索
- 布娃娃系统
- 载具物理
- 断裂破坏

### Web 端全链路

WebAssembly 目标已实现：

- WebGL2（GLES3.0 回退）+ WebGPU 双后端
- CSM 阴影、Bloom、Deferred Shading、GPU-Driven 全链路
- 与桌面端同一套代码

## 编辑器截图

> 编辑器基于 ImGui 构建，提供 40+ 面板，覆盖从场景编辑到打包分发的完整工作流。

**核心面板：**
- 场景层级（Scene Hierarchy）
- 属性检查器（Property Inspector）
- 资产浏览器（Asset Browser）
- 视口（Viewport）+ 多视口支持

**高级工具：**
- Shader Graph 可视化着色器编辑
- 可视化脚本（Visual Script）
- 动画状态机 / 时间线 / 重定向
- AI Chat 面板（@mention 上下文注入）

**工程能力：**
- Build Game：异步构建 + 多平台 + 加密打包
- 项目管理与插件系统
- WebSocket Control Server（JSON-RPC 2.0）

## 社区作品

暂无社区作品提交。如果你用 DSEngine 做了项目，欢迎通过以下方式分享：

1. 在 GitHub Discussions 发帖
2. 提供项目名称、截图/视频、简介
3. 我们会收录到这个页面
