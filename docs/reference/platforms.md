# 平台支持

| 平台 | 状态 | 说明 |
| --- | --- | --- |
| **Windows (x64)** | 主力 | 桌面构建、工具链、SDK、导出包的主要验证平台 |
| **Web / WASM** | 支持 | 面向浏览器的构建路径 |
| **Android** | 支持 | 移动端构建路径，含 APK 验证脚本 |

## 图形后端 × 平台

| 后端 | Windows | 备注 |
| --- | --- | --- |
| Vulkan | ✅ | 需 Vulkan SDK（构建期） |
| Direct3D 11 | ✅ | Windows 原生 |
| OpenGL | ✅ | 可配合 llvmpipe 软件渲染 |

## 运行时依赖

- Windows 上引擎/运行时**动态链接 MSVC CRT**。发布产物以 **app-local** 方式随包附带
  `vcruntime140*.dll` / `msvcp140*.dll`，因此目标机器即使没有安装
  「Visual C++ 2015–2022 Redistributable」也能直接运行。

> 平台支持的深度仍在演进。具体某平台某特性的可用性，建议以对应平台的构建与脚本实际验证为准。
