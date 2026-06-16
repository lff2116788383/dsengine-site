# 快速开始

有两条路径：**用预编译工具包**（最快，不必从源码构建引擎），或**从源码构建**（需要自定义引擎时）。

## 路径 A：使用预编译工具包（推荐新手）

1. 下载 `DSEngine-tools-v<版本>-win-x64.zip` 并解压。
2. 把解压目录加入 `PATH`（或直接在该目录内执行命令）。
3. 创建并运行你的第一个项目：

```bash
dse new lua MyGame            # 生成 Lua 项目骨架
dse build MyGame --out dist   # 构建出包：exe + game.bun + manifest
# 进入 dist 双击 MyGame.exe 即可运行
```

4. 打成可分发包：

```bash
dse dist --target win --in dist   # 生成可分发 zip（Export Template）
```

::: tip 开箱即用
工具包随附 **app-local 的 VC++ 运行时 DLL**（`vcruntime140*.dll` / `msvcp140*.dll`），
即使目标机器没有安装「Visual C++ 2015–2022 Redistributable」，导出的游戏也能直接运行。
:::

::: warning 无独显环境（远程桌面 / 虚拟机）
首次启动若报 `Failed to create GLFW window`，先用仓库的 `scripts/setup_swgl.ps1`
部署软件 OpenGL，然后 `dse build --with-swgl`。
:::

## 路径 B：从源码构建

适合需要修改引擎、启用可选模块（如 Vulkan、PhysX）或参与开发的场景。

### 前置依赖

- CMake ≥ 3.20
- 支持 C++20 的编译器（Windows 上为 Visual Studio 2022 / Build Tools）
- 启用 Vulkan 后端时需安装 Vulkan SDK

### 配置与构建

```bash
git clone --recursive https://github.com/lff2116788383/DSEngine.git
cd DSEngine

# 使用预设（推荐）
cmake --preset windows-x64-release
cmake --build --preset windows-x64-release
```

> 仓库使用 git submodule 管理第三方依赖，克隆时务必带 `--recursive`；
> 若已克隆可执行 `git submodule update --init --recursive`。

### 常用 CMake 开关

| 开关 | 说明 | 默认 |
| --- | --- | --- |
| `DSE_ENABLE_3D` | 启用 3D 渲染路径 | ON |
| `DSE_ENABLE_VULKAN` | 启用 Vulkan 后端 | 视平台 |
| `DSE_ENABLE_JOLT` | 启用 Jolt 3D 物理 | ON |
| `DSE_ENABLE_PHYSX` | 启用 PhysX（可选，需单独授权复核） | OFF |
| `DSE_BUILD_SHARED` | 以共享库（DLL）形式构建引擎 | 视配置 |
| `DSE_BUILD_EDITOR` | 构建 ImGui 编辑器 | 视配置 |

### 作为 SDK 集成到你的工程

```cmake
find_package(DSEngine REQUIRED)
target_link_libraries(my_game PRIVATE DSEngine::dse_engine)
```

打包脚本 `scripts/package_sdk.ps1` 会产出可被 `find_package` 消费的 SDK，
并随包附带第三方许可证汇总与 app-local 运行时。

下一步 → [整体架构](/guide/architecture)
