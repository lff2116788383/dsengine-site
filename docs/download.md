# 下载 DSEngine

DSEngine 的发布产物托管在 **GitHub Releases**，下面的列表会自动拉取最新版本的各平台资产。
若 GitHub 下载较慢，可使用**国内镜像**（见下方）。

<script setup>
import { ref, onMounted } from 'vue'

// 发布产物来自引擎仓库的 GitHub Releases
const REPO = 'lff2116388383/DSEngine'

// 国内镜像（可选）：部署前把下面占位换成真实地址，留空则不显示镜像区块。
// 约定：镜像目录下放与 GitHub 资产同名的文件，按 `${MIRROR_BASE}/${tag}/${assetName}` 取用。
const MIRROR_BASE = '' // 例：'https://cdn.你的域名.com/releases' 或 Gitee 附件直链前缀
const MIRROR_LABEL = '国内镜像'

const state = ref('loading') // loading | ok | empty | error
const rel = ref(null)
const assets = ref([])
const checksum = ref(null)

function fmtSize(bytes) {
  if (!bytes && bytes !== 0) return ''
  const mb = bytes / (1024 * 1024)
  if (mb >= 1024) return (mb / 1024).toFixed(2) + ' GB'
  if (mb >= 1) return mb.toFixed(1) + ' MB'
  return (bytes / 1024).toFixed(0) + ' KB'
}

function platformOf(name) {
  const n = name.toLowerCase()
  if (n.includes('win') || n.endsWith('.exe') || n.endsWith('.zip')) return 'Windows'
  if (n.includes('wasm') || n.includes('web') || n.includes('emscripten')) return 'Web / WASM'
  if (n.includes('linux') || n.endsWith('.tar.gz') || n.endsWith('.appimage')) return 'Linux'
  if (n.includes('mac') || n.includes('osx') || n.includes('darwin') || n.endsWith('.dmg')) return 'macOS'
  return '其它'
}

function isChecksum(name) {
  const n = name.toLowerCase()
  return n.includes('sha256') || n.endsWith('.sha256') || n === 'checksums.txt'
}

function mirrorUrl(tag, assetName) {
  if (!MIRROR_BASE) return null
  return `${MIRROR_BASE.replace(/\/$/, '')}/${tag}/${assetName}`
}

onMounted(async () => {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (res.status === 404) { state.value = 'empty'; return }
    if (!res.ok) { state.value = 'error'; return }
    const data = await res.json()
    rel.value = data
    const all = (data.assets || [])
    checksum.value = all.find((a) => isChecksum(a.name)) || null
    assets.value = all
      .filter((a) => !isChecksum(a.name))
      .map((a) => ({
        name: a.name,
        size: a.size,
        url: a.browser_download_url,
        platform: platformOf(a.name),
        mirror: mirrorUrl(data.tag_name, a.name),
      }))
    state.value = assets.value.length ? 'ok' : 'empty'
  } catch (e) {
    state.value = 'error'
  }
})
</script>

<ClientOnly>
  <div v-if="state === 'loading'" class="dl-note">正在从 GitHub 拉取最新版本…</div>

  <div v-else-if="state === 'ok'">
    <p class="dl-note">
      最新版本：<strong>{{ rel.name || rel.tag_name }}</strong>
      （<a :href="rel.html_url" target="_blank" rel="noopener">在 GitHub 上查看全部版本与历史</a>）
    </p>
    <table>
      <thead>
        <tr><th>平台</th><th>文件</th><th>大小</th><th>下载</th></tr>
      </thead>
      <tbody>
        <tr v-for="a in assets" :key="a.name">
          <td>{{ a.platform }}</td>
          <td><code>{{ a.name }}</code></td>
          <td>{{ fmtSize(a.size) }}</td>
          <td>
            <a :href="a.url" target="_blank" rel="noopener">GitHub</a>
            <template v-if="a.mirror"> · <a :href="a.mirror" target="_blank" rel="noopener">{{ MIRROR_LABEL }}</a></template>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="checksum" class="dl-note">
      校验文件：<a :href="checksum.browser_download_url" target="_blank" rel="noopener"><code>{{ checksum.name }}</code></a>
      —— 下载后请按下方步骤核对 SHA-256。
    </p>
    <p v-else class="dl-note">
      本次发布未附带独立校验文件；如需校验，请对照 Release 说明中的 SHA-256 值。
    </p>
  </div>

  <div v-else-if="state === 'empty'" class="dl-note">
    暂无正式发布版本。请前往
    <a :href="`https://github.com/${REPO}/releases`" target="_blank" rel="noopener">GitHub Releases</a>
    查看（含预发布/源码构建说明）。
  </div>

  <div v-else class="dl-note">
    自动拉取失败（可能是网络或 GitHub API 限流）。请直接前往
    <a :href="`https://github.com/${REPO}/releases`" target="_blank" rel="noopener">GitHub Releases</a>
    下载。
  </div>

  <template #fallback>
    <div class="dl-note">
      前往 <a :href="`https://github.com/lff2116388383/DSEngine/releases`" target="_blank" rel="noopener">GitHub Releases</a> 下载最新版本。
    </div>
  </template>
</ClientOnly>

## 校验完整性（SHA-256）

下载后建议核对哈希，确认文件完整且未被篡改。

::: code-group

```powershell [Windows · PowerShell]
Get-FileHash .\DSEngine-xxx.zip -Algorithm SHA256
# 把输出的 Hash 与 Release 提供的 SHA-256 值逐字比对
```

```bash [Linux / macOS]
sha256sum DSEngine-xxx.tar.gz      # Linux
shasum -a 256 DSEngine-xxx.tar.gz  # macOS
```

:::

## 国内镜像

GitHub 在国内访问可能较慢或不稳定。若你部署了国内镜像（对象存储 + CDN，或 Gitee Releases 附件），
请在 `docs/download.md` 顶部把 `MIRROR_BASE` 改为镜像前缀，镜像区块与每个资产的「国内镜像」直链会自动出现。

> 镜像目录约定：`${MIRROR_BASE}/${tag}/${assetName}`，即按版本号分目录、文件名与 GitHub 资产保持一致。

## 从源码构建

不想下预编译包？可直接克隆引擎仓库自行构建，见 [快速开始](/guide/getting-started) 与 [打包与分发](/guide/distribution)。

返回 → [文档索引](/reference/)
