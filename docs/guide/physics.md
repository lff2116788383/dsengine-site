# 物理

DSEngine 按维度选择物理后端：**3D 用 Jolt，2D 用 Box2D**，并可选启用 PhysX。

| 后端 | 维度 | 启用方式 | 默认 |
| --- | --- | --- | --- |
| [Jolt](https://github.com/jrouwe/JoltPhysics) | 3D | `DSE_ENABLE_JOLT` | ON |
| [Box2D](https://box2d.org/) | 2D | 随 2D 路径 | ON |
| PhysX | 3D | `DSE_ENABLE_PHYSX` | OFF |

## 能力

- 刚体动力学（动态 / 静态 / 运动学）
- 碰撞检测与碰撞事件
- 射线 / 形状查询（raycast / shape cast）
- 与 ECS 组件集成：把物理体作为组件挂到实体上

## 关于 PhysX（可选）

PhysX 默认关闭。若启用，请注意其再分发需遵循 NVIDIA 的授权条款——
发布前应对许可证做人工复核（引擎的许可证聚合脚本会把 PhysX 标记为「待补充」以提醒复核）。

下一步 → [dse 命令行](/guide/cli)
