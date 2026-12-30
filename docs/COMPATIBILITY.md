# 兼容性与验证记录

当前发布目标：DSH `0.4.0-rc.1`（`engines.dsh: ^0.4.0-rc.1`）。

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

## 已验证的内容（DSH 0.3.0-rc.5 Desktop）

- 新 bundle 安装返回 `applied`，旧四个 bundle 移除返回 `applied`。
- 左侧栏只剩一个 `BetterDSH`；`sidebar.panellist` 的 BetterDSH 条目与 `main` 的 `betterdsh` 键均 active，旧三个侧栏/主面板项不再存在。
- 总览正常显示四个开关；截图收件箱、对话清理、完成播报三个原面板都能在 BetterDSH 内打开；截图监听显示「正在监听截图」，对话清理列出对话，完成播报显示「正在监听输出完成」。
- 四个开关都实际关闭再开启过：`contextBridge` 关闭后工具列表不再有 `session_find` / `session_inject_context`，重新开启后恢复；`completion` 可在面板的「暂停播报」与总览开关之间联动；`screenshot` 关闭后隐藏导航并停掉监听进程，重新开启后恢复监听；`cleaner` 关闭后导航和菜单贡献消失，重新开启后恢复。
- 完成播报的「试播弹窗」在合并后的面板中可正常弹出并用 Esc 关闭；完成面板中已更新关于持久开关的提示文案。
- 设置文件确实写入 `%USERPROFILE%\.dsh\betterdsh\settings.json`，每次切换后的布尔值都能读到；把 `cleaner` 关掉后重载 Host，控制面板仍显示「已关闭」，证明开关能跨插件重载保持（重启 DSH 走同一读取路径）。
- 用合并后的对话清理面板给一个可丢弃的测试对话执行了两次确认的彻底删除，删除成功、对话数从 52 变 51，证明删除路由与确认对话框仍正常。
- Host 重载后插件恢复可用，截图监听自动恢复。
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
