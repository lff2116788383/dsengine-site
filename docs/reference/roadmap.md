# 路线图

下面是基于代码现状梳理的收敛方向，**不代表承诺的时间表**，仅说明优先级与意图。

## 已完成

- ✅ 四后端 RHI（Vulkan / D3D11 / OpenGL / WebGPU）
- ✅ 22+ 渲染 Pass（PreZ / CSM / Bloom / TAA / SSAO / SSR / DOF / 体积雾/云 / 水面 / WBOIT …）
- ✅ GPU-Driven 渲染（Indirect Draw + Hi-Z + Mega VAO + GPU 实例化）
- ✅ Render Graph（DAG 渲染图 + 自动拓扑排序 + 资源依赖推断）
- ✅ WebGPU 桌面级 parity（CSM / Bloom / Deferred / GPU-Driven / Compute 全链路）
- ✅ ECS + 20+ 功能域组件 + 20+ 3D 玩法子系统
- ✅ Lua 脚本（862 个可见函数、41 个绑定文件、热重载）
- ✅ ImGui 编辑器（40+ 面板、Shader Graph、Visual Script、动画工具、AI Chat）
- ✅ `dse` CLI（new / build / dist）
- ✅ SDK 打包（find_package 集成、许可证聚合、app-local 运行时、依赖审计）
- ✅ 50,000+ 行 GoogleTest（unit / integration / smoke 三层、像素级渲染验证）
- ✅ 第三方许可证聚合（随包 `THIRD_PARTY_LICENSES.md`）
- ✅ SDK → 消费工程 → 运行 的端到端验证

## 进行中

- 🔲 WebGPU 剩余 compute 特性（Grass/Hair WGSL 翻译、GPU Skinning 生产者接入）
- 🔲 干净机器（无 VS / 无 Vulkan SDK）实测分发产物
- 🔲 编辑器代码编辑器面板（Lua 语法高亮 + 自动补全 + 内置编辑）

## 深度打磨（持续）

- 渲染特性的生产级健壮性与性能
- 编辑器易用性打磨（UI/UX 细节、布局、响应式）
- 平台覆盖深度（Web / Android 特性对齐桌面端）
- 音频子系统深度（更多 DSP 效果、空间音频完善）
- Lua API 参考完善与更多示例

## 架构演进（1.0 之后）

这些是长期收益的技术债治理，**不阻塞 alpha/首个 Release**：

- 拆分构建模块：把单体引擎库按子系统拆出编译期边界
- RHI 分层：把「中层渲染概念」从薄硬件层中剥离
- 强类型资源句柄：替换裸 `unsigned int` 句柄
- 去除热路径上的字符串键 uniform
- Inline shader 统一迁移到外部 GLSL 源
- 收口进行中的统一/重构，稳定对外 API
- 跨后端一致性回归（先做冒烟，再做完整回归）

> 想了解某项的最新状态，**以代码与提交历史为准**。
