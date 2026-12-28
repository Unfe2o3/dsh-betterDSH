# BetterDSH

把四个本地 DSH 插件合并为一个 **BetterDSH** 插件：

| 功能 | 原插件 | 现在的位置 |
| --- | --- | --- |
| 截图收件箱 | `dsh-screenshot-inbox` | BetterDSH 控制面板 → 截图收件箱 |
| 对话清理 | `dsh-session-cleaner` | BetterDSH 控制面板 → 对话清理 |
| 完成播报（含可选完成提示音） | `dsh-completion-announcer` | BetterDSH 控制面板 → 完成播报 |
| 跨对话上下文注入 | `dsh-session-context-bridge` | BetterDSH 控制面板 → 跨对话上下文注入；工具 `session_find` / `session_inject_context` |

旧四个插件已经从当前 Desktop profile 中移除，源码目录仍保留在 `大肥鱼工作区` 里作为历史参考；以后修改请只改本目录 `betterdsh`，不要再安装旧包。当前只有一个插件行 `betterdsh`，以及左侧栏唯一的新入口 **BetterDSH**。

适配 DSH `0.4.0-rc.1`（`engines.dsh: ^0.4.0-rc.1`）。0.3.0-rc.5 的历史验证记录保留在下文。

## 控制面板

左侧栏点击 **BetterDSH**：

- **总览**：四张功能卡片，每张卡片右上角是开关，显示「已开启 / 已关闭 / 切换中…」。每个开关立即生效并写入磁盘，重启 DSH 后保持。完成播报卡片还会显示当前完成提示音是「开启」还是「关闭」；若完成播报已暂停但提示音偏好仍是开启，会明确显示「完成提示音：开启（暂停播报期间不生效）」。
- **截图收件箱 / 对话清理 / 完成播报**：原插件的完整面板，从左侧的 BetterDSH 导航切换过去；对应功能关闭时，这些导航项隐藏，面板不显示。
- **完成播报**面板新增「完成提示音」卡片：有独立的开关和「试听提示音」按钮。开关默认关闭，开启后会在 DSH 正常完成一次输出时播放一段简短的提示音。
- **跨对话上下文注入**：说明两个工具及当前开关作用，并可选择**默认注入模式**：发送消息（唤醒）或静默注入（不唤醒）。

开关保存在：

`$DSH_HOME/betterdsh/settings.json`（未设置 `DSH_HOME` 时是 `C:\Users\<你>\.dsh\betterdsh\settings.json`）

文件结构示例：`{ "version": 1, "features": { "screenshot": true, "cleaner": true, "completion": true, "contextBridge": true }, "contextMode": "wake", "completionSound": false }`。文件缺失或某项不是布尔值时，四项功能开关默认开启；`contextMode` 缺失或无效时默认为 `wake`；`completionSound` 缺失或无效时默认为 `false`（关闭）。修改后由 Host 在下次启动或插件重载时读取。

### 开关分别控制什么

- **截图收件箱 `screenshot`**：关闭时杀掉隐藏的剪贴板监听进程、清空本次收件的内存列表和临时 PNG，并隐藏右上角提示。重新开启会重新启动监听；原本的剪贴板基线逻辑仍由监听脚本处理。相关路由 `/api/screenshot-inbox/*` 保留。
- **对话清理 `cleaner`**：关闭时隐藏清理面板的导航/菜单项，卸载对原对话 `⋯` 菜单的两项注入（归档/删除）并让 `/api/session-cleaner/delete` 返回 403。原有 DSH 原生归档仍然可用。重新开启后菜单和面板恢复。
- **完成播报 `completion`**：与旧的「暂停播报 / 恢复播报」是**同一个开关**。关闭时 Host 的完成 feed 不记录新的正常结束，因此既不会弹窗也不会播放提示音；原 `/api/completion-announcer/settings` 现在也会更新 BetterDSH 的持久开关。完成记录本身仍只保留本次 Host 运行期间最近 20 条。重新开启后只响应新的完成，原有的 `completionSound` 选择保持不变。
- **跨对话上下文注入 `contextBridge`**：关闭时注销 `session_find` 和 `session_inject_context` 两个模型工具；重新开启时重新注册。旧的 `session_inject_context` / `session_find` 行为保持不变（查找当前对话排除、归档 / subagent 目标拒绝等）。

### 完成提示音（`completionSound`，默认关闭）

入口：左侧栏 **BetterDSH → 完成播报**，在状态区下方的 **完成提示音** 卡片中切换右侧开关；「试听提示音」随时可听，**总览**的完成播报卡片会同步显示「完成提示音：开启 / 关闭」。完成提示音偏好独立于完成播报总开关；若当前已暂停播报，需要先恢复播报再进完成播报页调整这个偏好（总览会标注暂停期间不生效），重新暂停不会丢失已选的提示音偏好。

- **默认关闭**：保留加入提示音之前的行为，需手动开启。开关立即写入 `settings.json` 的 `completionSound`，重启 DSH 或重载插件后保持；它与 `features.completion`（暂停/恢复）相互独立。
- **何时播放**：只有 `features.completion` 已开启、`completionSound` 已开启，且 Host 观察到一次正常完成（非子代理的 `turn/end`，`reason.kind === 'completed'`）时才播放。关闭提示音时仍正常弹窗；暂停完成播报时既不弹窗也不播放。
- **一次完成一次声音**：Host 在记录每条完成事件时保存当时的 `sound` 意向；Client 收到新事件时按该意向播放，不再用轮询到达时的当前开关二次覆盖——即使完成任务后、下一次轮询前提示音被关掉，这次已经完成的输出仍会按完成时的意向响一次（弹窗也照常显示）。同一批到达的多条完成会分别为各自的弹窗意图播放，队列仍按原顺序逐条显示。
- **试听与试播**：**试听提示音**按钮不受当前开关影响，总会播放示例并显示「上次播放：HH:MM:SS」；**试播弹窗**在提示音开启时会同时播放提示音，关闭时只弹窗。上次播放时间只保存在当前页面内存，不写入磁盘。
- **提示音本身**：随插件打包的一段约 0.72 秒、44.1 kHz 单声道 PCM 的原创双音提示音（A5 → E6），由 `scripts/make-completion-sound.mjs` 生成；Host 用受 DSH 同源鉴权保护的 `/api/completion-announcer/sound.wav` 提供，不访问网络。
- **播放失败**：声音播放被系统策略或浏览器阻止时，弹窗不受影响，完成播报面板会显示「提示音播放失败…」提示；重新点「试听提示音」即可重试。若浏览器要求用户交互后才允许音频，可先点一次试听或开关。
- **保存失败与键盘焦点**：提示音设置保存失败时不会改动当前显示的开关值，并显示可重试的错误横幅；正常的状态轮询不会清除该错误。暂停/恢复和提示音保存共用同一个 Host 串行写入队列，避免相互覆盖。进行保存或试听时，相关按钮通过 `aria-disabled` / `aria-busy` 表示忙碌状态而不是原生 `disabled`，处理函数也会拒绝重复操作，因此键盘焦点不会因异步状态变化而丢失。

### 默认注入模式（由用户选择）

在 **BetterDSH → 跨对话上下文注入 → 默认注入模式** 中用单选卡片选择：

- **发送消息（唤醒）** `contextMode: "wake"`：目标空闲时开始新一轮；运行中时在下一个输入边界作为 steer 收到。
- **静默注入（不唤醒）** `contextMode: "silent"`：只写入目标收件箱，不开始新一轮；空闲目标在下次被唤醒时读取，取消可能丢弃。

这个设置决定 `session_inject_context` 在**没有传入 `wake` 参数**时的默认行为；总览的跨对话注入卡片也会显示当前默认模式。模型只在用户明确要求时才应传入 `wake: true|false` 覆盖这一次调用的默认值。默认值对所有对话生效，不会按目标对话单独记忆。修改立即写入 `settings.json`，下次模型步骤起生效（工具在调用时实时读取）。

## 运行时与实现

### Host (`index.js` + `host/`)

- `index.js`：唯一的 Host 入口。注册总开关 API、读取/保存 `settings.json`（含 `completionSound`），创建并协调四个 Host 子模块。开机注入列表：`connection`、`workspaceRegistry`、`sessionPersistence`、`agents`、`sessionController`、`sessionQuery`、`tools`。另导出 `normalizeSettings`、`readSettingsFile`、`writeSettingsFile` 供自检使用。
- `host/screenshot.js`：原截图收件箱 Host 代码，新增 `initialEnabled` 与 `setEnabled()`，并把脚本路径指向包根目录的 `clipboard-watcher.ps1`。
- `host/cleaner.js`：原对话清理 Host 代码；删除路由增加功能开关检查，注册放入 `ctx.effect`。
- `host/completion.js`：原完成播报 Host 代码；完成 feed 新增 `soundEnabled` / `setSoundEnabled()`，记录的每条完成事件带当时的 `sound` 布尔值；`createCompletionFeature()` 接收 `initialSoundEnabled`、`requestSoundChange`，状态接口返回 `soundEnabled`。原有 `/api/completion-announcer/settings` 兼容 `{enabled}`，并新增 `{soundEnabled}` 支持；还注册 `/api/completion-announcer/sound.wav` 提供内置提示音。
- `host/context-bridge.js`：原跨对话上下文注入 Host 代码；工具改为可以随开关注册/注销；`resolveInjectionWake(explicitWake, defaultWake)` 处理显式 `wake` 覆盖与面板默认模式，原始 `search.js` 仍在包根目录。
- `clipboard-watcher.ps1`：原截图监听 PowerShell 脚本。
- `assets/completion-chime.wav`：内置完成提示音；`scripts/make-completion-sound.mjs` 可重新生成。

保留的旧 HTTP 路由（名称不变）：`/api/screenshot-inbox/*`、`/api/session-cleaner/delete`、`/api/completion-announcer/*`。

新增的控制面板路由（仍需 DSH 同源鉴权）：

- `GET /api/betterdsh/state` → `{ version, features, contextMode, completionSound }`
- `POST /api/betterdsh/features`，body `{ "feature": "screenshot|cleaner|completion|contextBridge", "enabled": true|false }`
- `POST /api/betterdsh/context-mode`，body `{ "mode": "wake|silent" }`
- `POST /api/betterdsh/completion-sound`，body `{ "enabled": true|false }`（写入 `completionSound` 并立即通知完成播报运行时）
- `POST /api/completion-announcer/settings` 仍兼容 `{ "enabled": true|false }`，并新增 `{ "soundEnabled": true|false }`；两者都落到同一份 BetterDSH 持久设置，响应包含 `{ enabled, soundEnabled, epoch, seq }`
- `GET /api/completion-announcer/sound.wav` → 内置提示音的 WAV 字节（`audio/wav`）

### Client (`client.js`，由源码生成)

不要直接手改根目录的 `client.js`；改下面这些源文件后重新生成：

- `src/client/legacy-screenshot.js`、`legacy-cleaner.js`、`legacy-completion.js`：原三个客户端 factory 的主体（组件、样式、词典、状态轮询都保留）。BetterDSH 在启动时把它们应用到一个**只收集、不注册**的 slots 代理上，再把捕获到的面板组件挂到自己的统一外壳中。原来的独立侧栏入口和独立 `main` 键不再注册。`legacy-completion.js` 新增完成提示音卡片、开关保存、试听/试播播放、播放失败和上次播放时间显示，以及收到带 `sound` 意向的新完成事件时通过 `new Audio('/api/completion-announcer/sound.wav?v=1')` 播放。
- `src/client/shell.js`：新的唯一侧栏入口 `betterdsh`、唯一 `main` 键 `betterdsh`、总览卡片与开关、四个导航项、三个旧 overlay 的启用门控、清理菜单的动态挂载/卸载，以及 `shell.js` 自己的 CSS 和词典（命名空间 `betterdsh`）。`/api/betterdsh/state` 的 `completionSound` 纳入总览状态；完成播报卡片显示当前提示音状态，并通过 `betterdsh:settings-changed` 窗口事件在旧面板改动设置后立即刷新总览。
- `scripts/build-client.mjs`：把上述三个 legacy factory 与 shell 拼成一个 `window.__ModuleLoader__.load({ id:'betterdsh', ... })` 的 `client.js`。

旧组件内部的 i18n 命名空间仍是 `dsh-screenshot-inbox`、`dsh-session-cleaner`、`dsh-completion-announcer`，这样不必重写原词典；统一外壳用 `betterdsh`。

重建和自检（在 `betterdsh` 目录）：

```powershell
$env:ELECTRON_RUN_AS_NODE='1'
& $env:DSH_NODE_EXECUTABLE scripts\build-client.mjs
& $env:DSH_NODE_EXECUTABLE tests\self-check.mjs
```

只有需要重新生成内置提示音时才运行 `& $env:DSH_NODE_EXECUTABLE scripts\make-completion-sound.mjs`；正常修改界面只需重建 `client.js`。

当前自检覆盖：原有搜索/注入模式/完成 feed 开关；新增 `completionSound` 默认值与磁盘读写往返、Host 下发 `soundEnabled`、完成事件记录当时的 `sound` 意向、完成时开启但轮询前关闭仍按意向响一次、暂停时仍保留独立的提示音偏好、无声音意图不播放、每条带声音的完成各触发一次播放、试听在关闭状态也可用、试播随开关播放/静音、播放失败提示与恢复、保存失败保留真实开关并可重试、旧设置路由兼容、声音路由返回的字节与打包 WAV 一致、忙碌控件保留焦点用的 `aria-disabled` 与暂停提示文案等。

修改 Host 或重建 Client 后，可在插件管理或 `plugin_manager` 对 `include:betterdsh` 执行启用（即使已启用也会触发重载）；Client 也能被 client HMR 推到已打开的页面。若界面没有更新，刷新 DSH 页面。

## 已验证的内容（DSH 0.3.0-rc.5 Desktop）

- 新 bundle 安装返回 `applied`，旧四个 bundle 移除返回 `applied`。
- 左侧栏只剩一个 `BetterDSH`；`sidebar.panellist` 的 BetterDSH 条目与 `main` 的 `betterdsh` 键均 active，旧三个侧栏/主面板项不再存在。
- 总览正常显示四个开关；截图收件箱、对话清理、完成播报三个原面板都能在 BetterDSH 内打开；截图监听显示「正在监听截图」，对话清理列出对话，完成播报显示「正在监听输出完成」。
- 四个开关都实际关闭再开启过：`contextBridge` 关闭后工具列表不再有 `session_find` / `session_inject_context`，重新开启后恢复；`completion` 可在面板的「暂停播报」与总览开关之间联动；`screenshot` 关闭后隐藏导航并停掉监听进程，重新开启后恢复监听；`cleaner` 关闭后导航和菜单贡献消失，重新开启后恢复。
- 完成播报的「试播弹窗」在合并后的面板中可正常弹出并用 Esc 关闭；完成面板中已更新关于持久开关的提示文案。
- 设置文件确实写入 `%USERPROFILE%\.dsh\betterdsh\settings.json`，每次切换后的布尔值都能读到；把 `cleaner` 关掉后重载 Host，控制面板仍显示「已关闭」，证明开关能跨插件重载保持（重启 DSH 走同一读取路径）。
- 用合并后的对话清理面板给一个可丢弃的测试对话执行了两次确认的彻底删除，删除成功、对话数从 52 变 51，证明删除路由与确认对话框仍正常。
- Host 重载后（修改截图脚本路径并触发重载）插件恢复可用，截图监听自动恢复。
- 默认注入模式面板：总览卡片能显示当前默认模式，跨对话注入页的「发送消息（唤醒）/ 静默注入（不唤醒）」单选卡片可点击并持久化（`contextMode: "silent"` 与 `"wake"` 都写入设置文件）。
- 实测把默认模式设为「静默注入」后，调用 `session_inject_context` 不传 `wake` 返回 `mode: "inject"`，没有唤醒空闲的临时测试对话；随后传 `wake: true` 显式覆盖，返回 `mode: "steer"`，目标才醒来并在回答中复述先前的静默暗号。
- 把默认模式切回「发送消息（唤醒）」后，不传 `wake` 返回 `mode: "steer"`，空闲目标被唤醒并回复，证明默认值实时生效且可切换。
- 该临时测试对话产生的真实完成事件在 BetterDSH 的右上角弹出「输出完成」播报；测试结束后临时对话和对应一次性定时任务均已清理，对话数回到 51。

### 完成提示音实测（2026-12-27）

- `scripts/build-client.mjs` 重建成功；`tests/self-check.mjs` 通过（含 Host/Client 提示音逻辑、设置磁盘往返、兼容路由与 WAV 字节校验）。
- 对 `include:betterdsh` 执行启用后返回 `applied`，Host 插件行 active，左侧栏 `sidebar.panellist` 仍为唯一 `betterdsh` 入口；BetterDSH → 完成播报正常打开，新增「完成提示音」卡片可见，初始为「已关闭」，总览卡片显示「完成提示音：关闭」。
- 实际点击「试听提示音」：播放动作成功完成，面板显示「上次播放：22:46:27」（说明 `/api/completion-announcer/sound.wav` 在运行时加载并播放成功）。
- 实际点击「完成提示音」开关开启：面板文案与开关切为「已开启」，`%USERPROFILE%\.dsh\betterdsh\settings.json` 写入 `"completionSound": true`。再次对 `include:betterdsh` 执行启用触发重载后，总览仍显示「完成提示音：开启」，完成播报页仍为「已开启」，证明持久化跨插件重载保持。
- 开启状态下实际点击「试播弹窗」：右上角弹出试播弹窗、焦点落到「知道了」，同时「上次播放」更新为 22:47:01，证明试播路径在提示音开启时会播放。
- 开启状态下在临时会话中实际发送一条短提示并等待完成：右上角弹出真实的「输出完成」播报（会话名「完成提示音测试成功」），「最近播报」新增 1 条记录，同时「上次播放」更新为 22:47:29，证明正常完成的真实事件会弹出播报并触发提示音播放。
- 实际关闭提示音开关后，`settings.json` 写回 `"completionSound": false`；此时再点「试播弹窗」仍弹窗，但「上次播放」保持 22:47:29 不变，证明关闭时只弹窗不播放。
- 审查后补充的边界修复：Client 改为按 Host 固化的每次完成 `sound` 意向播放（不再被轮询时的当前偏好二次屏蔽，自检回归覆盖“开启→完成→轮询前关闭→仍按意向响一次”）；提示音开关、试听与重试按钮改用 `aria-disabled` / `aria-busy` 保留键盘焦点，并加处理函数防重复；总览在“已暂停但提示音偏好为开启”时明确标注「暂停播报期间不生效」。最终重建后实际点击开关开启再关闭，保存完成后焦点仍停留在开关上，设置文件最终写回 `false`。
- 验证结束后，临时会话已从侧栏归档清理；DSH 窗口已恢复到原对话。最终保留的设置为默认值 `completionSound: false`。

## DSH 0.4.0-rc.1 兼容性检查（2026-12-28）

在本机将 DSH 升级到 `0.4.0-rc.1` 后做了检查。升级后 `engines.dsh` 仍为 `^0.3.0-rc.5`，DSH 因此拒绝加载 betterdsh（`Config.listConfigs` 中读不到 `include:betterdsh`，左侧栏也没有入口）。本次只把 `package.json` 的 `engines.dsh` 改为 `^0.4.0-rc.1`，未改功能代码。修改后：

- 用 `plugin_manager` 启用 `betterdsh` 返回 `application: "applied"`；`Config.listConfigs` 能读到 `include:betterdsh`；`sidebar.panellist` 中的 `betterdsh` 条目为 active。
- `tests/self-check.mjs` 通过，输出 `betterdsh self-check: ok (completion sound persistence, playback and failure recovery included)`。
- BetterDSH 总览和四个页签均可打开：截图收件箱显示「正在监听截图」；对话清理显示「60 个对话 / 8 个已归档」，工作区筛选可用；完成播报显示「正在监听输出完成」，完成提示音为「已关闭」；跨对话上下文注入显示默认模式「发送消息（唤醒）」。
- `session_find` 正常返回候选对话；用不存在的目标 id 调用 `session_inject_context` 时，请求走到了 `sessionController.resolveAgent` 并正确返回 `session ... not found`。
- 核对了 0.4.0 升级指南中与插件相关的部分：`workspace` 存储域升到 v3、`Workspace.path` / `status()` 移除、`WorkspaceView` 新增 `defaultEnvironmentId`、`workspace/session-stop` 改为 `{ sessionIds }`。betterdsh 没有直接使用上述被移除的工作区公开方法或事件；`workspaceRegistry.archivedSessionIds`、`pinnedSessionIds`、`entities` 和 `entity.detachSession` 仍在，`sessionPersistence` 的 JSONL 后端仍保留 `root`。
- 未在 0.4.0-rc.1 上重新执行端到端的「勾选 → 归档 → 二次确认彻底删除」流程，也未重新验证真实截图投递、真实完成弹窗 / 提示音和向另一对话成功注入；这些功能在 0.3.0-rc.5 上做过验证，其 Host 依赖接口在本版本仍存在。

### 已知风险与后续维护

- `host/cleaner.js` 仍通过运行时内部字段强制释放会话：`workspaceRegistry.entities` / `entity.record`、`agents.store` / `agents.detachEntered`、`sessions.store` / `sessions.detachEntered`，并直接按 `sessionPersistence.root` 删除目录。当前离线版 `0.4.0-rc.1` 中这些字段仍在，但它们不是公开 API；后续版本更适合迁移到正式的 `workspaceRegistry.deleteSession()` 和持久化删除接口。
- `src/client/legacy-cleaner.js` 中用于切回默认归档过滤的 `uiWorkspace.view.setArchivedFilter` 在新版已不存在。代码有存在性判断，不会报错，但这一步会静默跳过，在「显示已归档」视图下归档后可能仍看到已归档行，属于轻微行为差异。
- 本次除 `engines.dsh` 声明外未修改功能代码；上述两项属于内部依赖风险，不影响当前版本重新加载和面板使用。

## 限制

- 仅适用于带 `connection`、`workspaceRegistry`、`sessionPersistence`、`agents`、`sessionController`、`sessionQuery`、`tools` 的 Web / Desktop profile；核心工具接口不可用的 headless / SDK profile 不适合此 bundle。
- 四个开关是插件级主开关，不替代各自面板里的独立功能（例如对话清理面板里的勾选、完成播报的历史列表；完成播报的暂停按钮则就是 `completion` 开关）。`completionSound` 不在这四项 `features` 中，是独立的持久偏好，默认 `false`。
- 完成提示音只提供内置的一段短双音，不支持自定义音频文件、音量或音色；它是页面内音频，不是系统通知音；浏览器/系统策略阻止自动音频时需先用一次试听或开关交互解锁。
- 修改 `dialog.*` 等原面板文案请改 `src/client/legacy-*.js` 并重建，改总览/导航文案改 `src/client/shell.js`。
- 当前版本为合并 v1，未新增「删除某一对消息」等此前不存在的功能。

## 许可证

本项目采用 MIT License，详见 [LICENSE](LICENSE)。
