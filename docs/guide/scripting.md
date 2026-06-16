# 脚本（Lua）

游戏逻辑可用 **Lua** 编写，通过 [sol2](https://github.com/ThePhD/sol2) 绑定到引擎 API。
好处是逻辑可热迭代——改脚本不必每次都重编 C++。

## 创建一个 Lua 项目

```bash
dse new lua MyGame
```

生成的项目骨架包含入口脚本、项目配置（`project.dseproj`）与资源目录。

## 脚本与资产打包

`dse build` 会把脚本与资产打进运行时 bundle（`game.bun`）。运行时
（`DSEngine_Game`）通过虚拟文件系统（VFS）挂载该包，并以 Lua 的 searcher
加载其中的脚本模块。

```bash
dse build MyGame --out dist
# dist/ 下得到：MyGame.exe + game.bun + game.dsmanifest（双击即玩）
```

## 与 C++ 的关系

- C++ 侧负责引擎能力（渲染、物理、ECS、资源等）并向 Lua 暴露 API；
- Lua 侧负责玩法逻辑、关卡脚本、UI 行为等高频迭代的部分；
- 需要扩展底层能力时再回到 C++，二者各司其职。

> 具体可用的 Lua API 取决于引擎版本。建议以源码中的绑定定义为准（搜索 sol2 绑定处），
> 后续版本会补充更完整的 API 参考。

下一步 → [物理](/guide/physics)
