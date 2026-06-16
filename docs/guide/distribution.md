# 打包与分发

DSEngine 提供三种面向不同对象的分发产物，对应仓库 `scripts/` 下的打包脚本。

## 1. C++ SDK（给引擎集成方）

`scripts/package_sdk.ps1` 产出可被 `find_package(DSEngine)` 消费的 SDK：

- 公共头文件、导入库、运行时 DLL、CMake 包配置；
- 随包附带 **`THIRD_PARTY_LICENSES.md`**（聚合所有第三方组件许可证）；
- 随包附带 **app-local VC++ 运行时 DLL**，未装 VC++ Redistributable 的机器也能运行；
- 打包前自动做**依赖审计**（揪出误带的 debug/dev DLL、确认运行时齐备）。

```powershell
pwsh scripts/package_sdk.ps1 -Config Release -Enable3D
```

## 2. 预编译工具包（给做游戏的人）

`scripts/package_dse_tools.ps1` 产出 `dse` + standalone 运行时的工具包：

- `dse.exe`、`DSEngine_Game.exe`；
- app-local VC++ 运行时 DLL + `THIRD_PARTY_LICENSES.md`；
- 同样在打包前做依赖审计。

```powershell
pwsh scripts/package_dse_tools.ps1
```

## 3. 游戏导出包（给玩家）

由 `dse build` / `dse dist` 产出，见 [dse 命令行](/guide/cli)。

## 合规与可运行性

发布前的两条硬性底线，DSEngine 的打包脚本已内建：

1. **第三方许可证合规**：所有依赖（MIT / BSD / zlib / ISC / FTL …）的版权与许可证文本随包提供；
2. **干净机器可运行**：以 app-local 方式随包附带 MSVC 运行时 DLL，避免「双击即崩」。

> 可用 `scripts/verify_sdk.ps1` 跑端到端验证（构建 → 安装 → 消费 → 运行），
> Release 配置下还会执行许可证聚合 + 运行时收集 + 依赖审计。

返回 → [文档索引](/reference/)
