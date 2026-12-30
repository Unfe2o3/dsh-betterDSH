# 更新日志

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 的结构，版本号使用语义化版本。

## [1.0.0] - 2026-12-30

首个公开发布版本。

### 新增

- 统一为一个 DSH bundle：左侧栏唯一入口 **BetterDSH** 与统一控制面板。
- **截图收件箱**：监听剪贴板截图，在右上角提示；确认后加入当前对话输入框，不会自动发送；仅在 Windows 支持自动检测。
- **对话清理**：按工作区筛选会话，批量归档，以及带二次确认的彻底删除。
- **完成播报**：DSH 正常完成一次回复时在右上角弹出提醒，支持暂停、试播和最近记录；子代理不触发。
- **完成提示音**：可选的短提示音（默认关闭），支持试听、试播和持久化设置。
- **跨对话上下文注入**：提供 `session_find` 与 `session_inject_context` 工具，可在控制面板选择默认的「发送消息（唤醒）」或「静默注入」模式。
- 四个功能开关统一持久化到 `$DSH_HOME/betterdsh/settings.json`。
- MIT License、项目 README、兼容性记录和发布指南。

### 兼容性

- 适配 DSH `0.4.0-rc.1`（`engines.dsh: ^0.4.0-rc.1`）。
- DSH `0.3.0-rc.5` 上的历史验证记录保存在 [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)。

### 发布与安装

- 增加 GitHub Actions Release 工作流：推送 `v*` 标签时构建、自检并打包 `betterdsh-<version>.tgz`，附加到 GitHub Release。
- 配置 `NPM_TOKEN` 后可自动发布到 npm；未配置时只发布 GitHub Release。
- npm 包名称为 `betterdsh`（发布后可在 DSH「添加插件」里直接输入）。
