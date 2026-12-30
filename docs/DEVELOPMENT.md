# 开发与实现

本文件保留 BetterDSH 的内部实现、构建和自检说明。安装与使用见根目录 [README](../README.md)，兼容性验证记录见 [COMPATIBILITY](COMPATIBILITY.md)。

## 运行时与实现

### Host（`index.js` + `host/`）

- `index.js`：唯一的 Host 入口。注册总开关 API、读取/保存 `settings.json`（含 `completionSound`），创建并协调四个 Host 子模块。开机注入列表：`connection`、`workspaceRegistry`、`sessionPersistence`、`agents`、`sessionController`、`sessionQuery`、`tools`。另导出 `normalizeSettings`、`readSettingsFile`、`writeSettingsFile` 供自检使用。
- `host/screenshot.js`：截图收件箱 Host 代码；包含剪贴板监听进程管理、收件箱状态、图片读取与临时缓存清理。
- `host/cleaner.js`：对话清理 Host 代码；提供 `/api/session-cleaner/delete` 删除路由，并受 BetterDSH 的 `cleaner` 开关控制。
- `host/completion.js`：完成播报 Host 代码；完成 feed 包含 `soundEnabled` / `setSoundEnabled()`，记录的每条完成事件带当时的 `sound` 布尔值；`createCompletionFeature()` 接收 `initialSoundEnabled`、`requestSoundChange`。原有 `/api/completion-announcer/settings` 兼容 `{enabled}`，并新增 `{soundEnabled}` 支持；另外注册 `/api/completion-announcer/sound.wav` 提供内置提示音。
- `host/context-bridge.js`：跨对话上下文注入 Host 代码；`session_find` / `session_inject_context` 可随开关注册和注销；`resolveInjectionWake(explicitWake, defaultWake)` 处理单次 `wake` 覆盖与面板默认模式。
- `clipboard-watcher.ps1`：截图监听 PowerShell 脚本。
- `assets/completion-chime.wav`：内置完成提示音；`scripts/make-completion-sound.mjs` 可重新生成。

保留的旧 HTTP 路由（名称不变）：`/api/screenshot-inbox/*`、`/api/session-cleaner/delete`、`/api/completion-announcer/*`。

控制面板路由（仍需 DSH 同源鉴权）：

- `GET /api/betterdsh/state` → `{ version, features, contextMode, completionSound }`
- `POST /api/betterdsh/features`，body `{ "feature": "screenshot|cleaner|completion|contextBridge", "enabled": true|false }`
- `POST /api/betterdsh/context-mode`，body `{ "mode": "wake|silent" }`
- `POST /api/betterdsh/completion-sound`，body `{ "enabled": true|false }`（写入 `completionSound` 并立即通知完成播报运行时）
- `POST /api/completion-announcer/settings` 仍兼容 `{ "enabled": true|false }`，并新增 `{ "soundEnabled": true|false }`；两者都落到同一份 BetterDSH 持久设置，响应包含 `{ enabled, soundEnabled, epoch, seq }`
- `GET /api/completion-announcer/sound.wav` → 内置提示音的 WAV 字节（`audio/wav`）

### Client（`client.js`，由源码生成）

不要直接手改根目录的 `client.js`；改下面这些源文件后重新生成：

- `src/client/legacy-screenshot.js`、`legacy-cleaner.js`、`legacy-completion.js`：原三个客户端 factory 的主体（组件、样式、词典、状态轮询都保留）。BetterDSH 在启动时把它们应用到一个**只收集、不注册**的 slots 代理上，再把捕获到的面板组件挂到自己的统一外壳中。原来的独立侧栏入口和独立 `main` 键不再注册。`legacy-completion.js` 包含完成提示音卡片、开关保存、试听/试播播放、播放失败和上次播放时间显示，以及收到带 `sound` 意向的新完成事件时通过 `new Audio('/api/completion-announcer/sound.wav?v=1')` 播放。
- `src/client/shell.js`：唯一的侧栏入口 `betterdsh`、唯一的 `main` 键 `betterdsh`、总览卡片与开关、四个导航项、三个旧 overlay 的启用门控、清理菜单的动态挂载/卸载，以及 `shell.js` 自己的 CSS 和词典（命名空间 `betterdsh`）。`/api/betterdsh/state` 的 `completionSound` 纳入总览状态；完成播报卡片显示当前提示音状态，并通过 `betterdsh:settings-changed` 窗口事件在旧面板改动设置后立即刷新总览。
- `scripts/build-client.mjs`：把上述三个 legacy factory 与 shell 拼成一个 `window.__ModuleLoader__.load({ id:'betterdsh', ... })` 的 `client.js`。

旧组件内部的 i18n 命名空间仍是 `dsh-screenshot-inbox`、`dsh-session-cleaner`、`dsh-completion-announcer`，因此不必重写原词典；统一外壳用 `betterdsh`。

## 本地构建与自检

需要 Node.js 24 或更新版本。在 `betterdsh` 目录运行：

```powershell
node scripts\build-client.mjs
node tests\self-check.mjs
```

在 DSH 的 Electron 运行环境中，可以使用 DSH 自带的 Node：

```powershell
$env:ELECTRON_RUN_AS_NODE='1'
& $env:DSH_NODE_EXECUTABLE scripts\build-client.mjs
& $env:DSH_NODE_EXECUTABLE tests\self-check.mjs
```

只有需要重新生成内置提示音时才运行 `node scripts/make-completion-sound.mjs`（或上面对应的 DSH Node 形式）；正常修改界面只需重建 `client.js`。

当前自检覆盖：搜索/注入模式/完成 feed 开关；`completionSound` 默认值与磁盘读写往返、Host 下发 `soundEnabled`、完成事件记录当时的 `sound` 意向、完成时开启但轮询前关闭仍按意向响一次、暂停时仍保留独立的提示音偏好、无声音意图不播放、每条带声音的完成各触发一次播放、试听在关闭状态也可用、试播随开关播放/静音、播放失败提示与恢复、保存失败保留真实开关并可重试、旧设置路由兼容、声音路由返回的字节与打包 WAV 一致、忙碌控件保留焦点用的 `aria-disabled` 与暂停提示文案等。

修改 Host 或重建 Client 后，可在 DSH 插件管理页重新启用 BetterDSH，或在 agent 中调用 `plugin_manager` 对 `include:betterdsh` 执行启用（即使已启用也会触发重载）。Client 也能被 client HMR 推到已打开的页面；若界面没有更新，刷新 DSH 页面。

## 合并说明

BetterDSH 把四个本地插件合并为一个 bundle，保留旧路由和工具名，便于从旧插件平滑迁移：

| 功能 | 原插件 |
| --- | --- |
| 截图收件箱 | `dsh-screenshot-inbox` |
| 对话清理 | `dsh-session-cleaner` |
| 完成播报（含可选完成提示音） | `dsh-completion-announcer` |
| 跨对话上下文注入 | `dsh-session-context-bridge` |

旧插件已从开发机 Current Desktop profile 中移除，历史源码保留在本机工作区作为参考；当前只应安装本目录的 BetterDSH。
