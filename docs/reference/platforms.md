# 平台支持

| 平台 | 状态 | 说明 |
| --- | --- | --- |
| **Windows (x64)** | 主力 | 桌面构建、工具链、SDK、导出包的主要验证平台 |
| **Web / WASM** | 支持 | WebGL2（GLES3.0 回退）+ WebGPU（桌面级 parity）双后端 |
| **Android** | 支持 | 移动端构建路径，含 APK 验证脚本 |

## 图形后端 × 平台

| 后端 | Windows | Web | Android | 备注 |
| --- | --- | --- | --- | --- |
| Vulkan | ✅ | — | ✅ | 需 Vulkan SDK（构建期） |
| Direct3D 11 | ✅ | — | — | Windows 原生 |
| OpenGL | ✅ | — | ✅ | 可配合 llvmpipe 软件渲染 |
| WebGL2 | — | ✅ | — | GLES3.0 回退路径 |
| WebGPU | — | ✅ | — | Compute + SSBO + GPU-driven |

## Web 端详情

Web 端通过 Emscripten 构建，支持两个后端：

- **WebGL2**（GLES3.0）：回退路径，覆盖不支持 WebGPU 的浏览器
- **WebGPU**：桌面级 parity，已实现：
  - CSM 级联阴影（per-cascade frustum-slice + real atlas sampling）
  - Spot / Point 光源阴影
  - HDR Bloom 链（extract/down/up/composite WGSL + ACES tone mapping）
  - Deferred Shading（MRT gbuffer + deferred lighting）
  - GPU-Driven 渲染（MultiDrawIndexedIndirect + Mega VAO + Hi-Z 剔除）
  - HDR / IBL / WBOIT
  - Compute Shader 基础设施（morph / Hi-Z / bloom）
  - GPU Skinning + SSBO（能力声明，生产者接入中）

WebGPU 后端使用手译 WGSL 着色器，所有功能通过离屏像素回读 harness 验证。

## CMake 预设

| 预设组 | 目标系统 | 后端 |
| --- | --- | --- |
| `windows-x64-{debug,relwithdebinfo,release}` | Windows | GL + Vulkan + D3D11 |
| `wsl-{debug,relwithdebinfo,release}` | WSL/Linux | GL |
| `web-{debug,release}[-3d]` | Emscripten | WebGL2 (+WebGPU) |

## 运行时依赖

- Windows 上引擎/运行时**动态链接 MSVC CRT**。发布产物以 **app-local** 方式随包附带
  `vcruntime140*.dll` / `msvcp140*.dll`，因此目标机器即使没有安装
  「Visual C++ 2015–2022 Redistributable」也能直接运行。

> 平台支持的深度仍在演进。具体某平台某特性的可用性，建议以对应平台的构建与脚本实际验证为准。
