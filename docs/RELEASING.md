# 发布与维护指南

本文件写给维护者，说明如何生成 Release、如何发布到 npm，以及安装名称的约束。

## 安装名称说明

- **GitHub Releases**：可以把 `.tgz` 下载到本地后在 DSH「添加插件」里填绝对路径；也可以填 `.tgz` 直链。
- **GitHub 仓库地址**：填完整地址 `https://github.com/Unfe2o3/dsh-betterDSH`（或 `github:Unfe2o3/dsh-betterDSH`）。这条路径需要本机能运行 Git 并访问 GitHub。
- **npm 包名**：只有本包发布到 npm 后，才能在「添加插件」里直接填包名 `betterdsh`。
- **不能只填 `dsh-betterDSH`**：DSH 把不含斜杠的文本当作 npm 包名，而 npm 包名只能使用小写字母；当前 npm 包名是 `betterdsh`。`dsh-betterDSH` 只是 GitHub 仓库名，不是 npm 包名。如果以后希望改成 `dsh-betterdsh` 短名，需要同时修改 `package.json` 的 `name`、`cordis.patch.yml` 的行名、`client.js` 的模块 id、`index.js` 的导出名和相关测试，是一次破坏性更强的重命名。

## 发布前检查

需要 Node.js 24 或更新版本。在 `betterdsh` 目录运行：

```powershell
node scripts\build-client.mjs
node tests\self-check.mjs
```

检查应通过：

```text
betterdsh self-check: ok (completion sound persistence, playback and failure recovery included)
```

确认版本号与更新日志一致，然后在 `package.json` 中提升版本号并更新 `CHANGELOG.md`。Release 标签必须和 `package.json` 的版本一致，例如：

```text
package.json version = 1.0.0  ->  tag = v1.0.0
```

## 生成可上传的 tarball

本地有 pnpm 时：

```powershell
pnpm pack --pack-destination dist
```

然后会得到 `dist\betterdsh-<version>.tgz`。这个压缩包就是 Release 资产，也是 DSH「添加插件」支持的 tarball 形式。不要把它提交到 Git（本地 `.gitignore` 已忽略 `dist/` 和 `*.tgz`）。

## 通过 GitHub Actions 自动发布

仓库中的 [`.github/workflows/release.yml`](../.github/workflows/release.yml) 会在推送 `v*` 标签时执行：

1. 检出代码；
2. 重建 `client.js`；
3. 运行 `tests/self-check.mjs`；
4. 检查标签与 `package.json` 版本是否一致；
5. 执行 `pnpm pack` 生成 `betterdsh-<version>.tgz`；
6. 创建或更新对应的 GitHub Release，并附加 `.tgz` 资产；
7. 如果仓库配置了 `NPM_TOKEN` Secret，则同时执行 `npm publish --access public`。

### 不用本地 Git 也能发布（网页操作）

1. 确认仓库根目录已经有 `.github/workflows/release.yml`。由于网页上传会跳过隐藏目录，建议在 GitHub 仓库选择 **Add file → Create new file**，文件名填 `.github/workflows/release.yml`，粘贴工作流内容后提交。
2. 打开仓库的 **Releases → Draft a new release**。
3. Tag 填 `v1.0.0`，选择 **Create new tag on publish**，标题填 `v1.0.0`，正文粘贴 `CHANGELOG.md` 的对应内容。
4. 点 **Publish release**，或先保存草稿。标签事件触发 Actions 后，工作流会构建并附加 `betterdsh-1.0.0.tgz`。
5. 在仓库的 **Actions** 页面确认 Release 工作流成功。

如果本机已经生成了 `dist\betterdsh-1.0.0.tgz`，也可以直接在 Release 编辑页把它拖进附件区；不要和自动附加的同名资产重复上传。

## 发布到 npm

### 自动方式（推荐）

1. 在 npmjs.com 注册账号，并确认包名 `betterdsh` 可用（当前检查为 404，未被同名包占用；正式发布前请再到 npmjs.com 确认一次）。
2. 在 npm 账号设置中创建一个有发布权限的 Token。
3. 在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 新建 `NPM_TOKEN`。
4. 创建并发布 `v1.0.0` 标签/Release，工作流会自动发布到 npm。

没有配置 `NPM_TOKEN` 时，工作流只生成 GitHub Release，不会尝试发布到 npm。

### 手动方式

```powershell
npm login
npm publish --access public
```

发布成功后，用户在 DSH「添加插件」里直接输入：

```text
betterdsh
```

即可安装。该方式走用户选择的 npm 安装源（如 npm 官方源或中国大陆镜像源），不需要 Git，也不需要下载 GitHub Release 资产。

## 发布后核对

- GitHub Release 页面能看到 `betterdsh-<version>.tgz`；
- DSH「添加插件」填该 `.tgz` 的本地绝对路径能读到包信息并安装；
- 如果已发布到 npm，填 `betterdsh` 能读到包信息并安装；
- 安装后在 DSH 插件管理页启用，左侧栏出现 **BetterDSH**；
- 将 `README.md` 里的版本徽章、兼容性说明和 `CHANGELOG.md` 同步到本次发布。
