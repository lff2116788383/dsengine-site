# 渲染（四后端 RHI）

DSEngine 的渲染核心是一套 **RHI（Rendering Hardware Interface）抽象**，
将「描述要画什么」与「具体图形 API 怎么画」解耦。

## 四套后端

| 后端 | 适用场景 | 平台 |
| --- | --- | --- |
| **Vulkan** | 追求性能与现代特性、跨平台桌面 | Windows / Linux |
| **Direct3D 11** | Windows 上稳定、兼容面广 | Windows |
| **OpenGL** | 兼容旧硬件、配合软件渲染（llvmpipe）覆盖无独显环境 | Windows / Linux / Android |
| **WebGPU** | Web 端桌面级 parity（Compute + SSBO + GPU-driven） | Emscripten |

Web 端同时支持 **WebGL2**（GLES3.0 回退路径）和 **WebGPU**（桌面级 parity 路径），
WebGPU 可用时走 parity 路径，否则自动回退到 WebGL2。

后端在编译期通过 CMake 开关启用，运行时可用环境变量选择：

```bash
# 强制使用某个后端（示例）
set DSE_RHI_BACKEND=d3d11      # Windows cmd
export DSE_RHI_BACKEND=vulkan  # bash
```

> 引擎在编译期已内置后端选择顺序（如 Vulkan → D3D11 → OpenGL）。
> 设备初始化失败时自动降级到下一个后端。

## Render Graph

DSEngine 内置 **DAG 渲染图**，以声明式方式注册渲染 Pass：

```cpp
graph.AddPass("Bloom")
    .Read(hdr_rt)
    .Write(bloom_rt)
    .SetExecute([&](RhiDevice* rhi, CommandBuffer* cb) {
        // 实际渲染逻辑
    });
```

Render Graph 自动完成拓扑排序、资源依赖推断和无用 Pass 剔除。

## 22+ 内置渲染 Pass

| Pass | 说明 |
|------|------|
| PreZ | 深度预渲染 |
| CSM Shadow | 3 级级联阴影（per-cascade frustum-slice + atlas） |
| Spot / Point Shadow | 聚光灯 / 点光源阴影（cubemap 6 面） |
| Forward Scene | PBR 前向渲染 + GPU-driven 纹理桶绘制 |
| Clustered Forward+ | 面向大量动态光源的分簇着色 |
| Bloom | 5 级 mip 降采样 + compute/quad 双路径 |
| TAA / FXAA | 时间抗锯齿 / 快速近似抗锯齿 |
| Auto Exposure | luminance histogram + adaptation |
| SSAO | 屏幕空间环境光遮蔽 |
| SSR | 屏幕空间反射 |
| DOF | 景深（bokeh 参数） |
| Motion Blur | 运动向量驱动的模糊 |
| Light Shaft | 体积光 ray march |
| Volumetric Fog / Cloud | 高度指数雾 + Mie 散射 / 半分辨率云 |
| WBOIT | 无序透明渲染 |
| Water | Gerstner wave + 折射 |
| Outline / Decal | 描边 / 贴花 |
| Hi-Z Build | Compute shader Hi-Z 金字塔 + 遮挡剔除 |

## GPU-Driven 渲染

- **MultiDrawIndexedIndirect** + Mega VAO：单次 draw call 提交大量实例
- **Hi-Z 遮挡剔除**：compute shader 构建深度金字塔 → 剔除 dispatch
- **GPU 实例化**：大量同 mesh 实例高效渲染
- **Compute Shader 蒙皮**：4-pass GPU 蒙皮
- **Compute Shader 草地/头发**：GPU 驱动的草地风场和头发 Verlet 积分

## 着色器编译链

GLSL 源（`*.frag/.vert/.comp`）经 `dse_shader_compiler` 编译为 SPIR-V，
再嵌入为 C++ 头文件（`*.gen.h`），烧进可执行文件——运行时不读 `.frag` 文件。

WebGPU 路径使用手译 WGSL 着色器。

DSSL（自研着色器语言）提供 Lua DSL 接口，降低材质编写门槛。

## 软件渲染兜底

在没有独立显卡的环境（远程桌面、虚拟机、CI）里，可配合 Mesa 的软件 OpenGL（llvmpipe）：

```bash
# 部署软件 GL 后构建
scripts/setup_swgl.ps1
dse build MyGame --with-swgl
```

下一步 → [脚本（Lua）](/guide/scripting)
