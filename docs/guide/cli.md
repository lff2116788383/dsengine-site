# dse 命令行

`dse` 是引擎的一条龙命令行工具，覆盖**创建项目 → 构建出包 → 打包分发**。

## dse new

创建一个新项目骨架。

```bash
dse new lua MyGame        # 创建一个 Lua 项目
```

> 可用的模板取决于版本（如 Lua 项目骨架等）。运行 `dse new --help` 查看当前支持的模板。

## dse build

把项目构建成可运行的出包：定位 standalone 运行时、复制运行时及其同目录依赖 DLL、
打包资产为 `game.bun`、生成 `game.dsmanifest`，并写出启动脚本。

```bash
dse build MyGame --out dist
```

产物目录 `dist/` 通常包含：

| 文件 | 说明 |
| --- | --- |
| `MyGame.exe` | 由 standalone 运行时复制、重命名而来 |
| `game.bun` | 打包后的资产（可挂载、可加密） |
| `game.dsmanifest` | 启动清单（窗口标题、入口等） |
| 运行时依赖 DLL | 运行时同目录的 DLL（含随工具包附带的 app-local VC++ 运行时） |

常用选项：

| 选项 | 说明 |
| --- | --- |
| `--out <dir>` | 指定输出目录 |
| `--with-swgl` | 附带 Mesa 软件 OpenGL（无独显环境用） |

::: tip 干净机器可运行
当 `dse` 来自预编译工具包时，`DSEngine_Game.exe` 与 app-local 的 VC++ 运行时 DLL 同目录，
`dse build` 会把它们一并拷进出包，因此导出的游戏在未装 VC++ Redistributable 的机器上也能直接运行。
:::

## dse dist

把构建产物打成可分发的压缩包（Export Template）。

```bash
dse dist --target win --in dist
```

| 选项 | 说明 |
| --- | --- |
| `--target <平台>` | 目标平台（如 `win`） |
| `--in <dir>` | 输入：`dse build` 的产物目录 |

下一步 → [打包与分发](/guide/distribution)
