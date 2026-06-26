# 引擎对比

DSEngine 与主流游戏引擎的功能对比。帮助你快速判断 DSEngine 是否适合你的项目。

::: tip 阅读提示
本对比基于各引擎公开文档与 DSEngine 0.1.0-alpha 实际能力。alpha 阶段各子系统深度参差，对比侧重「是否具备」而非「深度如何」。
:::

## 总览

<table class="ds-compare-table">
  <thead>
    <tr>
      <th>维度</th>
      <th class="highlight">DSEngine</th>
      <th>Unity</th>
      <th>Godot</th>
      <th>Unreal</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>语言</td>
      <td class="highlight">C++20 + Lua</td>
      <td>C#</td>
      <td>GDScript / C++ / C#</td>
      <td>C++ / Blueprint</td>
    </tr>
    <tr>
      <td>开源协议</td>
      <td class="highlight">Apache-2.0</td>
      <td>商业（订阅制）</td>
      <td>MIT</td>
      <td>商业（分成制）</td>
    </tr>
    <tr>
      <td>渲染后端</td>
      <td class="highlight">Vulkan / D3D11 / OpenGL / WebGPU</td>
      <td>D3D11/12 / Vulkan / Metal / GLES</td>
      <td>Vulkan / D3D12 / Metal / GLES</td>
      <td>D3D11/12 / Vulkan / Metal</td>
    </tr>
    <tr>
      <td>GPU-Driven</td>
      <td class="highlight">✅ 原生支持</td>
      <td>✅ SRP Batcher</td>
      <td>部分</td>
      <td>✅ Nanite</td>
    </tr>
    <tr>
      <td>ECS</td>
      <td class="highlight">✅ entt 原生</td>
      <td>✅ DOTS</td>
      <td>❌ 传统节点树</td>
      <td>❌ 传统 Actor</td>
    </tr>
    <tr>
      <td>脚本系统</td>
      <td class="highlight">Lua（862 函数）</td>
      <td>C#</td>
      <td>GDScript / C#</td>
      <td>Blueprint / C++</td>
    </tr>
    <tr>
      <td>着色器语言</td>
      <td class="highlight">DSSL（自研 DSL）</td>
      <td>ShaderLab / HLSL</td>
      <td>GLSL / VisualShader</td>
      <td>Material Editor / HLSL</td>
    </tr>
    <tr>
      <td>Web 导出</td>
      <td class="highlight">✅ WebGL2 + WebGPU</td>
      <td>✅ WebGL2</td>
      <td>✅ WebGL2</td>
      <td>❌</td>
    </tr>
    <tr>
      <td>命令行工具链</td>
      <td class="highlight">✅ dse CLI</td>
      <td>✅ Unity CLI</td>
      <td>部分</td>
      <td>✅ UnrealBuildTool</td>
    </tr>
    <tr>
      <td>可视化编辑器</td>
      <td class="highlight">ImGui（40+ 面板）</td>
      <td>成熟 IDE</td>
      <td>成熟 IDE</td>
      <td>成熟 IDE</td>
    </tr>
  </tbody>
</table>

## 详细对比

### 渲染能力

<table class="ds-compare-table">
  <thead>
    <tr>
      <th>渲染特性</th>
      <th class="highlight">DSEngine</th>
      <th>Unity (URP/HDRP)</th>
      <th>Godot 4</th>
      <th>Unreal 5</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Render Graph</td><td class="highlight">✅ DAG</td><td>✅ SRP</td><td>✅</td><td>✅</td></tr>
    <tr><td>PBR + IBL</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>级联阴影（CSM）</td><td class="highlight">✅ 3 级</td><td>✅</td><td>✅</td><td>✅ Virtual Shadow Map</td></tr>
    <tr><td>Clustered Forward+</td><td class="highlight">✅</td><td>✅ HDRP</td><td>✅</td><td>✅</td></tr>
    <tr><td>SSAO</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>SSR</td><td class="highlight">✅</td><td>✅ HDRP</td><td>✅</td><td>✅</td></tr>
    <tr><td>体积雾/云</td><td class="highlight">✅</td><td>✅ HDRP</td><td>部分</td><td>✅ Volumetric</td></tr>
    <tr><td>Bloom</td><td class="highlight">✅ 5 级 mip</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>TAA</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅ TSR</td></tr>
    <tr><td>DOF</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>Hi-Z 遮挡剔除</td><td class="highlight">✅ Compute</td><td>✅</td><td>部分</td><td>✅ Nanite</td></tr>
    <tr><td>Compute Shader 蒙皮</td><td class="highlight">✅ 4-pass</td><td>✅</td><td>❌</td><td>✅</td></tr>
  </tbody>
</table>

### 物理与玩法

<table class="ds-compare-table">
  <thead>
    <tr>
      <th>物理/玩法</th>
      <th class="highlight">DSEngine</th>
      <th>Unity</th>
      <th>Godot</th>
      <th>Unreal</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>3D 物理引擎</td><td class="highlight">Jolt / PhysX（可选）</td><td>PhysX / Havok</td><td>GodotPhysics / Jolt</td><td>Chaos</td></tr>
    <tr><td>2D 物理</td><td class="highlight">Box2D</td><td>Box2D</td><td>GodotPhysics2D</td><td>❌</td></tr>
    <tr><td>布料模拟</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>流体</td><td class="highlight">✅ SPH</td><td>第三方</td><td>第三方</td><td>✅ Niagara</td></tr>
    <tr><td>断裂破坏</td><td class="highlight">✅</td><td>第三方</td><td>第三方</td><td>✅ Chaos</td></tr>
    <tr><td>布娃娃</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>载具</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>寻路导航</td><td class="highlight">Recast & Detour</td><td>NavMesh</td><td>NavigationServer</td><td>NavMesh</td></tr>
  </tbody>
</table>

### 工具链与工作流

<table class="ds-compare-table">
  <thead>
    <tr>
      <th>工具链</th>
      <th class="highlight">DSEngine</th>
      <th>Unity</th>
      <th>Godot</th>
      <th>Unreal</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>命令行创建项目</td><td class="highlight">✅ dse new</td><td>✅</td><td>部分</td><td>✅</td></tr>
    <tr><td>命令行构建</td><td class="highlight">✅ dse build</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>命令行打包分发</td><td class="highlight">✅ dse dist</td><td>✅</td><td>部分</td><td>✅</td></tr>
    <tr><td>SDK 集成</td><td class="highlight">find_package()</td><td>Package Manager</td><td>GDExtension</td><td>Plugin</td></tr>
    <tr><td>Shader Graph</td><td class="highlight">✅</td><td>✅</td><td>✅ VisualShader</td><td>✅ Material Editor</td></tr>
    <tr><td>可视化脚本</td><td class="highlight">✅</td><td>✅ Bolt</td><td>✅ VisualScript</td><td>✅ Blueprint</td></tr>
    <tr><td>动画状态机</td><td class="highlight">✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
    <tr><td>资产加密</td><td class="highlight">✅ AES-128</td><td>✅</td><td>❌</td><td>✅</td></tr>
  </tbody>
</table>

## 选择建议

### 选 DSEngine 如果你：

- 想用 **C++ 直接开发**，不想受 C# 或 GDScript 限制
- 需要 **Web 端发布**（WebGL2 + WebGPU 双后端）
- 喜欢 **ECS + 脚本** 工作流，追求逻辑快速迭代
- 需要 **命令行一条龙**从建项目到出包分发
- 想要 **Apache-2.0 开源**，完全掌控引擎源码
- 是独立开发者或小团队，项目规模中等

### 选 Unity 如果你：

- 需要成熟的生态系统和 Asset Store
- 团队规模较大，需要完善的协作工具
- 目标平台包括主机（PS/Xbox/Switch）
- 更习惯 C# 开发

### 选 Godot 如果你：

- 需要完全开源（MIT）且免费无分成
- 项目以 2D 为主
- 喜欢节点树的场景组织方式
- 社区活跃，文档丰富

### 选 Unreal 如果你：

- 追求 AAA 级画面（Nanite、Lumen、MetaHuman）
- 预算充足，接受 5% 分成
- 团队有 C++ 经验
- 需要完善的多人网络框架

::: warning 说明
DSEngine 目前为 0.1.0-alpha，部分子系统仍在持续打磨。对比中 ✅ 表示功能已实现，但深度可能不如成熟引擎。建议查看 [路线图](/reference/roadmap) 了解收敛方向。
:::
