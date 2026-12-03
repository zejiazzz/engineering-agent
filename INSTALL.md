# 安装研发 Agent

可以把本文发给能操作本机终端的大模型，让它安装并验证。可直接发送发布版本中本文件的 GitHub 地址。已有本地发布源时，发送本文件和发布源目录。希望固定版本或指定宿主时，再补充对应参数。

## 发给大模型的安装任务

填好下面的地址后发给模型。GitHub 发布后，可以提供具体标签下的 `INSTALL.md` 链接。本地安装时，可直接附上本文或填写模型可读取的绝对路径。

```text
请读取安装指南，在当前机器执行研发 Agent 的安装和验证，并汇报结果。
安装指南：<发布版本中的 INSTALL.md 链接或本地绝对路径>
来源：<可选，安装指南地址已经指向 GitHub 仓库时可省略，否则填写可信仓库地址或本地发布源目录>
版本：<可选，已经发布的 Git 标签或完整提交 SHA>
宿主：<可选，可填一个或多个，例如 codex、claude-code、workbuddy>
验收项目：<可选，已有项目的本地绝对路径>
```

## 模型执行步骤

### 1. 确认来源、宿主和环境

1. 使用用户给出的本地发布源或 Git 仓库。用户只提供 GitHub 上的 `INSTALL.md` 链接时，从该链接识别仓库与分支或标签，将同一仓库作为发布源。已有本地发布源时确认目录中有 `install.mjs`、`host-adapters.mjs`、`core.md` 和 `defaults.json`。缺少可信来源时，只向用户补问来源。
2. 从远程安装时，在空目录克隆指定仓库。给了版本时核对实际检出的标签或提交，版本不一致时停止执行安装器。未给版本时，优先读取发布方明确推荐的稳定版本。只提供了仓库默认版本且用户同意从该来源安装时，记录实际检出的提交。更新已有源码目录前检查是否有未保存到 Git 的改动，必要时用独立 checkout。
3. 用户明确选择宿主时使用该选择。未指定时，仅在当前宿主可以由会话环境或启动方式确定时采用它。机器上存在某个程序只说明它可用。当前宿主和目标宿主无法确定时，询问要给哪个工具安装。可选 ID 见下表。
4. 检查 `node --version`。安装器要求 Node.js 16.9 及以上，建议使用团队支持的 Node.js 版本。Git 用于从远程取源码。宿主程序、模型和账号由接入方已有配置提供。

### 2. 预览后安装

从发布源根目录执行。以下以 Codex 为例，换成实际宿主 ID。

```bash
node install.mjs --host codex --dry-run
node install.mjs --host codex
```

先运行普通的 `--dry-run`。核对输出的共享目录与宿主文件实际路径，然后执行普通安装。安装器会检查这些实际目标的规则生成标记、符号链接或生效的覆盖文件。收到明确的 `--bundle-only` 提示时，再按下表选择接入方式并重新预览。用户明确要求只更新共享包时，也可按下表使用 `--bundle-only`。例如 `CODEX_HOME` 指向新目录时，普通安装会在该目录写入用户级入口。

共享包默认安装到 `~/.agent-harness/`。已设置 `AGENT_HARNESS_HOME` 时沿用该目录。宿主实际使用自定义配置目录时，在预览和安装命令都加入 `--host-dir` 并传入该目录。用户选择多种宿主时，逐一运行并记录结果。

| 环境 | 安装和启用方式 |
| --- | --- |
| 普通 Codex | `--host codex` 写入用户级入口和独立审查角色。 |
| 由规则生成工具维护全局入口的 Codex，或存在生效的 `AGENTS.override.md` | 预览和安装都加 `--bundle-only`。在当前规则的可信生成源中登记发布包的 `codex-global.md`，用该生成器刷新实际生效入口。已有登记时核对它指向本次共享包。生成源不可修改时报告“共享包已安装，入口待登记”。 |
| 普通 Claude Code | `--host claude-code` 登记用户级指令和审查角色。 |
| Claude Code 的全局指令是符号链接或由其他工具维护 | `--host claude-code --bundle-only` 安装全局 `engineering-agent` Skill 和审查角色。通过 Skill 启用，保留现有全局指令的维护方式。 |
| Cursor | `--host cursor` 安装全局 `engineering-agent` Skill 和只读审查角色。可直接说「用研发 Agent」或在技能入口选择它。 |
| WorkBuddy | `--host workbuddy` 安装全局 `engineering-agent` Skill。可直接说「用研发 Agent」或在技能入口选择它。 |
| DeepSeek Harness | `--host deepseek-harness` 安装用户级指令和 Skill。宿主使用自定义 profile 时，按其实际配置判断可用入口和子代理能力。 |
| OpenCode V2 | `--host opencode` 安装用户级指令和审查角色。用户级入口另有生成源时，使用 `--bundle-only`，在生成源登记读取共享包 `core.md` 的入口。 |

Codex、Claude Code、Cursor 和 OpenCode 会登记 `product-manager`、`ui-designer`、`developer`、`tester`、`code-reviewer` 五个专业角色。主 Agent 为当前会话，按实际任务派发并在获得授权后负责 Git 提交。WorkBuddy 和 DeepSeek Harness 将相同职责交给宿主可用的独立子任务。普通安装和 `--bundle-only` 均将完整的 `ui-design-explorer-skill` 安装到共享包的 `skills/ui-design-explorer-skill/`。设计角色和其他宿主的独立设计子任务都可以从该目录读取工作流、参考资料和种子案例，直接出稿。已有同名个人安装或符号链接继续由原方式管理。新增案例默认写入用户主目录下的 `.agent-harness-data/ui-design-explorer-skill/cases/`；可用 `--library` 指定其他位置。

全局目录受工具沙箱保护时，按工具提示获取写入批准。遇到未托管的同名配置或符号链接时，保留已有配置，根据上表选择可用入口或报告冲突路径。安装任务的写入范围为研发 Agent 共享包和所选宿主的用户级入口。业务仓库、模型凭据和应用权限各自由对应项目或宿主管理。

### 3. 验证安装和项目接入

1. 核对安装器退出码、共享包的 `core.md`、`compose.mjs`、`acceptance.md` 、`verify.mjs` 和 `workflow.mjs`，以及预览里选择的入口、Skill 或角色文件。核对实际目标宿主的生效入口指向本次共享包。能在使用同一宿主配置目录的新会话看见并调用时，再确认入口已加载。
2. 在无项目清单的临时目录执行下面的装配检查。使用自定义共享包时保留同一个 `AGENT_HARNESS_HOME`。该命令只校验和预览装配，适合验证发布包和默认能力是否完整。

   ```bash
   node "${AGENT_HARNESS_HOME:-$HOME/.agent-harness}/compose.mjs" \
     code-review frontend-standards git-delivery feishu-defects \
     acceptance engineering-diagnostics role-collaboration
   ```

   PowerShell 可将路径替换为安装器输出的绝对路径。

3. 用户指定验收项目时，在项目根目录运行同一 `compose.mjs` 的无参检查。用例、真实验收、续验和验收排障可直接装配 `acceptance`。普通项目无需为此创建项目清单。项目已有验收约定时，可在清单中用同一 ID 指定触发条件和项目适配器。
4. 能启动目标宿主新会话时，发起只读验收「用研发 Agent 只读核对当前项目的验证入口，说明加载了哪些项目规则」。通过 Skill 登记的宿主可以显式选择 `engineering-agent`。浏览器、MCP、独立审查等能力以实际可用和授权为准。
5. 汇报实际来源和版本、已安装的宿主、共享目录、写入入口、装配结果、宿主加载结果及待办。安装失败时保留错误和文件位置，优先完成可独立验证的部分。

## 更新与回退

项目旧清单若覆盖了新版默认清单已移除的专项验收，先迁移项目条目。已关闭的旧 ID 可以移除；仍使用的场景改为带自己 `when` 和项目内 `entry` 的项目插件，或给共用 `acceptance` 配置项目 `adapter`。原业务命令将观察和附件传给 `verify.mjs`，保留原始记录供续验。准备好项目改动后升级共享包，再在该项目运行无参 `compose.mjs` 及相关验收入口。

更新时按新的已发布版本取得源码，重跑所用宿主的同一安装命令。安装器整体替换托管共享包，移除已退出发布的文件，并更新当前宿主的托管入口。已用规则生成工具接入时，入口内容发生变化才同步生成源。回退时用前一发布版本重新安装，并确认宿主入口和项目适配器与该版本兼容。

回退到只登记 UI 设计与独审的版本时，核对新版新增的 `product-manager`、`developer`、`tester` 三个角色。回退到引入 `role-collaboration` 之前的版本时，还需核对 `ui-designer`。先备份有变化的项目清单和宿主入口。为每个已升级宿主恢复旧安装。目标版本仍支持 `role-collaboration` 时，保留有效的项目清单和覆盖；仅当目标版本尚无此插件时，才恢复相应旧清单，或移除旧版无法解析的协作插件条目（如仅含 `adapter` 或 `enabled: false` 的覆盖）。旧安装器只管理旧版认识的文件。按目标版本核对 `agents/<角色名>.toml`（Codex）或 `agents/<角色名>.md`（Claude Code、Cursor、OpenCode）。只有路径与原安装预览一致、带对应的 `business-agent-managed: <角色名>` 标记且内容确为本次安装产物时，才清理多出的注册；已有的项目或用户角色继续保留。最后运行旧版装配命令，并在新会话核对实际角色。

更多共享能力、项目清单示例和宿主官方文档见 [README](README.md)。
