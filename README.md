# BetterDSH

[![GitHub release](https://img.shields.io/github/v/release/Unfe2o3/dsh-betterDSH?include_prereleases&label=release&sort=semver)](https://github.com/Unfe2o3/dsh-betterDSH/releases)
[![DSH](https://img.shields.io/badge/DSH-%5E0.4.0--rc.1-5b6cf0)](https://github.com/Unfe2o3/dsh-betterDSH#兼容性)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**给 DeepSeek Harness（DSH）的一体化效率插件。** 把截图收件箱、对话清理、完成播报（含提示音）和跨对话上下文注入合并成一个 bundle，提供统一的 **BetterDSH** 控制面板。

> 当前适配 DSH `0.4.0-rc.1`。DSH `0.3.0-rc.5` 的历史验证记录见 [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)。

## 功能

| 功能 | 说明 |
| --- | --- |
| **截图收件箱** | DSH 运行期间自动发现新截图，在右上角弹出缩略图；确认后加入当前对话输入框，不会自动发送。自动检测目前仅支持 Windows。 |
| **对话清理** | 按工作区筛选会话，批量归档，以及带连续两次确认的彻底删除。 |
| **完成播报** | DSH 正常完成一次回复时在右上角弹出提醒，可暂停、试播并查看最近记录；子代理会话不会触发。 |
| **完成提示音** | 完成播报的可选短提示音，默认关闭；支持试听、试播和持久化偏好。 |
| **跨对话上下文注入** | 提供 `session_find` 和 `session_inject_context` 工具，按描述查找其他对话，并把上下文发送或静默注入目标对话。 |

所有功能都集中在左侧栏唯一的 **BetterDSH** 入口中，每个功能都有独立开关；设置保存在 `$DSH_HOME/betterdsh/settings.json`，重启 DSH 后保持。

## 安装

在 DSH 左侧栏打开 **插件 → 添加插件**，按安装方式填入对应内容。

| 安装方式 | 在「添加插件」里填写 | 前提 |
| --- | --- | --- |
| **GitHub Releases（推荐）** | 下载后的 `.tgz` 绝对路径 | 已从 Releases 下载压缩包 |
| **GitHub Releases 直链** | `.tgz` 的下载地址 | 本机能访问 GitHub |
| **GitHub 仓库** | `https://github.com/Unfe2o3/dsh-betterDSH` | 本机有 Git，且能访问 GitHub |
| **npm 包名** | `betterdsh` | 本包已发布到 npm |

### 方式一：从 GitHub Releases 安装（推荐）

Release 中的 `betterdsh-<version>.tgz` 是完整的插件安装包，不需要 Git。

1. 打开 [Releases](https://github.com/Unfe2o3/dsh-betterDSH/releases)，下载最新版本的 `betterdsh-<version>.tgz`。
2. 在 DSH 打开 **插件 → 添加插件**。
3. 输入下载文件的绝对路径，例如：

   ```text
   C:\Users\<你的用户名>\Downloads\betterdsh-1.0.0.tgz
   ```

4. 等待 DSH 读取包信息，点击 **安装**；安装完成后选择 **立即启用**。
5. 如果左侧栏没有马上出现 **BetterDSH**，刷新 DSH 页面或重启 DSH。

也可以直接填写 Release 资产的下载链接，例如：

```text
https://github.com/Unfe2o3/dsh-betterDSH/releases/download/v1.0.0/betterdsh-1.0.0.tgz
```

> [!NOTE]
> 安装源下拉框只影响 npm 包名查询；GitHub 地址和 `.tgz` 直链需要本机能够访问 GitHub。如果无法直连 GitHub，先在浏览器下载 `.tgz`，再填写本地绝对路径即可。

### 方式二：通过 GitHub 仓库地址安装

在 **添加插件** 输入：

```text
https://github.com/Unfe2o3/dsh-betterDSH
```

或者：

```text
github:Unfe2o3/dsh-betterDSH
```

DSH 会通过 Git 拉取仓库、读取 `package.json` 并安装。此方式需要本机已安装 Git，并且能够访问 GitHub。

### 方式三：通过 npm 包名安装

当本包发布到 npm 后，在 **添加插件** 直接输入：

```text
betterdsh
```

这是最方便的方式：不需要 Git，也不需要手动下载压缩包。安装会使用你在对话框中选择的安装源（例如 npm 官方源或中国大陆镜像源）。

> [!IMPORTANT]
> 当前 npm 包名是 `betterdsh`，GitHub 仓库名是 `dsh-betterDSH`。
>
> DSH 会把不含斜杠的输入按 **npm 包名**处理，而 npm 包名只能使用小写字母；所以只输入 `dsh-betterDSH` 不能安装本插件。请使用上面的 Releases 路径、完整 GitHub 地址，或发布到 npm 后输入 `betterdsh`。

### 安装后

1. 在插件管理页确认 **BetterDSH** 已启用。
2. 左侧栏点击 **BetterDSH**，进入控制面板。
3. 在总览中按需开启或关闭四项功能。默认四项都开启。

## 使用说明

### 总览

四张功能卡片分别显示当前开关状态。切换后立即生效并写入磁盘；关闭某项功能后，对应的面板或工具会按设计隐藏或注销。

### 截图收件箱

- 在 DSH 打开时按 `Win+Shift+S` 截图，或复制一张图片。
- 新截图会出现在右上角，确认后加入当前对话的输入框，**不会自动发送**。
- 截图只保存在本机 DSH 数据目录，下次启动 DSH 时自动清空。
- 自动检测仅支持 Windows；无法检测时会显示状态提示。

### 对话清理

- 按工作区筛选会话，可勾选多个会话后批量归档。
- 归档会把对话从侧栏移除；彻底删除会清除本机会话日志、投影缓存和工作区引用。
- 彻底删除需要**连续确认两次**，删除后无法恢复。
- 当前主视图正在使用的会话受到保护；需要停止的运行中会话会先归档并停止其活动。

### 完成播报与提示音

- 每当 DSH 正常完成一次回复，右上角会弹出一次「输出完成」播报。
- 面板中的「暂停播报」就是 `completion` 功能开关；暂停后既不弹窗也不播放提示音。
- 「完成提示音」默认关闭，在 **BetterDSH → 完成播报** 中开启；可随时点击「试听提示音」。
- 提示音是页面内音频，不是系统通知音；如果浏览器策略阻止自动播放，先点击一次「试听提示音」或完成提示音开关即可解锁。
- 「最近播报」只保留本次 DSH 运行期间最近 20 条记录，重启或重载插件后清空。

### 跨对话上下文注入

- 开启后模型可使用 `session_find` 和 `session_inject_context`；关闭后两个工具会注销。
- 默认注入模式在 **BetterDSH → 跨对话上下文注入** 中选择：

  - **发送消息（唤醒）**：空闲目标会开始新一轮；运行中的目标在下一个输入边界收到上下文。
  - **静默注入（不唤醒）**：只写入目标收件箱，不立即开始新一轮。

- 模型应仅在你明确要求时调用这些工具；目标不能是当前对话、已归档对话或子代理会话。

## 配置

所有开关和偏好保存在：

```text
$DSH_HOME/betterdsh/settings.json
```

若未设置 `DSH_HOME`，Windows 默认路径是：

```text
C:\Users\<你的用户名>\.dsh\betterdsh\settings.json
```

默认配置：

```json
{
  "version": 1,
  "features": {
    "screenshot": true,
    "cleaner": true,
    "completion": true,
    "contextBridge": true
  },
  "contextMode": "wake",
  "completionSound": false
}
```

- 四项功能开关默认都为 `true`；缺失或非布尔值时回退为默认开启。
- `contextMode` 默认 `wake`，可选 `silent`。
- `completionSound` 默认 `false`，独立于完成播报总开关。
- 文件由控制面板即时写入；手动修改后，在下次启动 DSH 或重载插件时生效。

## 兼容性

| DSH 版本 | 状态 |
| --- | --- |
| `0.4.0-rc.1` | 已验证，当前 `engines.dsh: ^0.4.0-rc.1` |
| `0.3.0-rc.5` | 历史版本验证通过；当前包已不再接受该范围 |

详细的升级检查、验证记录和已知风险见 [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)。

当前已知注意事项：

- 对话清理依赖若干 DSH 运行时内部字段；在 `0.4.0-rc.1` 中仍然可用，但未来 DSH 版本可能需要迁移到官方删除接口。
- 对话清理在新版 DSH 中归档后自动切回默认归档过滤的行为会静默跳过，属于轻微 UI 行为差异，不影响面板加载。

## 隐私与安全

- 所有功能都在本机运行，不上传截图、对话内容或设置。
- 截图缓存位于 `$DSH_HOME/screenshot-inbox`，每次启动 DSH 时清空。
- 完成播报记录只保存在内存中，不写入磁盘。
- 跨对话注入只在本地 DSH 会话之间传递文本。
- **彻底删除会话不可恢复。** 使用前请确认选中的对话。
- DSH 插件以宿主权限运行。请只安装你信任的来源，并优先使用 GitHub Releases 或你确认过的 npm 发布者。

## 常见问题

**输入 `dsh-betterDSH` 提示无效？**

因为 DSH 将无斜杠输入视为 npm 包名，而 npm 包名只接受小写；`dsh-betterDSH` 是 GitHub 仓库名，不是 npm 包名。请填写完整 GitHub 地址，或使用 Releases 的 `.tgz` 路径/链接，或等 npm 发布后输入 `betterdsh`。

**安装后左侧栏没有 BetterDSH？**

确认插件已启用，并确认 DSH 版本满足 `^0.4.0-rc.1`。然后刷新页面或重启 DSH。

**GitHub 仓库地址安装失败？**

确认本机安装了 Git 并能访问 GitHub；也可以改用 Release 中的 `.tgz` 本地路径安装。安装源下拉框不代理 GitHub 下载。

**输入 `betterdsh` 找不到包？**

本包尚未发布到 npm，或当前 npm 镜像尚未同步该版本。可以先使用 Releases 安装。

**完成时没有声音？**

确认完成播报没有暂停、完成提示音开关已开启，并先点一次「试听提示音」以解除浏览器的音频自动播放限制。只有正常完成的回复会触发，子代理不会。

**对话清理删除失败或提示仍在运行？**

等待该对话当前回复结束，确认它不是当前主视图正在使用的会话；如果问题持续，请保留错误提示和 DSH 版本信息后反馈。

## 开发

需要 Node.js 24 或更新版本。在仓库目录运行：

```powershell
node scripts\build-client.mjs
node tests\self-check.mjs
```

在 DSH 的 Electron 运行环境中也可以运行：

```powershell
$env:ELECTRON_RUN_AS_NODE='1'
& $env:DSH_NODE_EXECUTABLE scripts\build-client.mjs
& $env:DSH_NODE_EXECUTABLE tests\self-check.mjs
```

开发时的架构、Host/Client 说明和自检覆盖见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。发布流程和 npm/Release 维护说明见 [docs/RELEASING.md](docs/RELEASING.md)。

## 发布与版本

- 版本记录见 [CHANGELOG.md](CHANGELOG.md)。
- 推送 `v*` 标签会触发 [Release 工作流](.github/workflows/release.yml)：重建客户端、运行自检、生成 `betterdsh-<version>.tgz` 并附加到 GitHub Release。
- 配置 npm 发布 Token 后，同一流程可自动发布到 npm；未配置时只发布 GitHub Release。

## 许可证

本项目采用 [MIT License](LICENSE)。

BetterDSH 合并并扩展了四个本地 DSH 插件的能力；DSH 本身及相关名称归其各自权利人所有。
