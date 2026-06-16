# 渲染（多后端 RHI）

DSEngine 的渲染核心是一套 **RHI（Rendering Hardware Interface）抽象**，
将「描述要画什么」与「具体图形 API 怎么画」解耦。

## 三套后端

| 后端 | 适用场景 |
| --- | --- |
| **Vulkan** | 追求性能与现代特性、跨平台桌面 |
| **Direct3D 11** | Windows 上稳定、兼容面广 |
| **OpenGL** | 兼容旧硬件、配合软件渲染（llvmpipe）覆盖无独显环境 |

后端在编译期通过 CMake 开关启用，运行时可用环境变量选择：

```bash
# 强制使用某个后端（示例）
set DSE_RHI_BACKEND=d3d11      # Windows cmd
export DSE_RHI_BACKEND=vulkan  # bash
```

> 引擎在编译期已内置后端选择顺序（如 Vulkan → D3D11 → OpenGL）。
> 若你需要「设备初始化失败时自动降级到下一个后端」的运行时回退策略，请参考[路线图](/reference/roadmap)。

## 渲染能力

- **Render Graph**：以图的方式声明渲染通道与资源依赖，自动管理过渡与生命周期。
- **Clustered 光照**：面向大量动态光源的分簇着色。
- **GI / 反射探针**：全局光照与反射探针，提升场景光照质感。
- **Hi-Z 遮挡剔除**：基于层级深度的可见性裁剪，减少过绘制。
- **蒙皮 / 形变 / 毛发**：骨骼蒙皮、morph target 与毛发渲染。
- **GPU-driven**：把更多剔除/提交工作放到 GPU 侧。

## 软件渲染兜底

在没有独立显卡的环境（远程桌面、虚拟机、CI）里，可配合 Mesa 的软件 OpenGL（llvmpipe）：

```bash
# 部署软件 GL 后构建
scripts/setup_swgl.ps1
dse build MyGame --with-swgl
```

下一步 → [脚本（Lua）](/guide/scripting)
