# @ianwusb/dsh-spec-driven-delivery

DSH **Agent 预设**：规格驱动交付。把一个需求按六个固定步骤推进，每步都有明确产物与准入条件。

> 从内置 `standard` 预设派生（`@deepseek-ai/dsh-web-app 0.2.1-rc.2` 的 `standard.patch.yml`），
> 只做三处改动：预设身份（id/name/description/order）、persona 前缀换成六步流程、
> `skill-filesystem` 的 `customSkillDirs` 指向本预设自带的 skills 目录。

## 六步流程

| 步骤 | 产物 | 准入条件 |
|---|---|---|
| 1 需求澄清 | 对话里的需求摘要 | **等用户确认后才继续**；不建任何文件/目录/仓库 |
| 2 项目初始化 | 本地目录 + `git init` + GitHub 私有仓 | 先自检 `git`/`gh auth`/identity，失败就如实报错并停下 |
| 3 写规格 | 仓库根 `SPEC.md` | 背景/目标/功能与非功能需求/接口与数据/验收标准/风险；推断项标为假设；不写代码 |
| 4 评审循环 | `SPEC.md` 评审日志 | `document-reviewer` 子代理评审，最多 3 轮；未通过不进入第 5 步 |
| 5 制定计划 | `PLAN.md` | 里程碑、编号任务、依赖、每个任务一条可执行的验证命令 |
| 6 实现与验证 | 交付物 + 验证结果 | 按依赖顺序执行，跑每条验证命令并如实报告；未完成项列明原因 |

任何时刻用户可以跳回前面的步骤——后续产物视为过期，从失效点重做。

## 安装

> **版本说明**：npm 上目前是 `0.1.0`；本仓库 `master` 为 `0.1.1`，修掉了 DSH 0.2.2 已移除的
> `@deepseek-ai/dsh-tool-subagent-control/list-agents` 子路径引用（该引用会让预设显示「加载失败」）。
> 0.1.1 发布到 npm 后 `@latest` 即指向修复版；在那之前，装 `0.1.0` 的用户需要手动删掉
> `cordis.patch.yml` 里 `tool-subagent-list-agents` 那两行，或直接用本仓库代码。

```bash
# 1) 注册预设（官方 CLI 会同步 profile 的 dependencies 与 bundles）
dsh plugin --profile desktop add @ianwusb/dsh-spec-driven-delivery@latest

# 2) 投放 skills 与审核员 agent（写入 $DSH_HOME，默认 ~/.dsh）
npx --yes @ianwusb/dsh-spec-driven-delivery dsh-spec-delivery-setup

# 3) 重启 DSH（预设与 skill 在进程启动时加载）
```

安装后在新建会话的模式选择里出现「**规格驱动交付**」（`order: 5`）。

## 包含的内容

- `cordis.patch.yml`：`- insert:` 一条 `@deepseek-ai/dsh-agent-preset`（22 条顶层插件行、含分组内共 31 条：persona、agent-instructions、time-context、tool-bash/pwsh/fs/fs-search/jobs/schedule/todo/web/present/ask-user/skill、command-goal、tool-goal、subagent 系列等）。
- `assets/skills/{brainstorming,spec,plan}/SKILL.md`：仅在该模式下可用（`customSkillDirs` 指向 `$DSH_HOME/spec-driven-delivery/skills`）。
- `assets/agents/document-reviewer.md`：第 4 步评审用的子代理（`model: inherit`，不钉死 provider）。

## 可移植性

`customSkillDirs` 用 `!!js` 表达式在加载时计算，不再硬编码某台机器的路径：

```
- !!js (process.env.DSH_HOME || ((process.env.USERPROFILE || process.env.HOME) + '/.dsh')) + '/spec-driven-delivery/skills'
```

## 已知限制

- 第 2 步创建的是 **GitHub 私有仓**（预设原文如此）；想改成公开仓需自行修改 persona 文案。
- 第 4 步的 `document-reviewer` 若不存在，persona 会要求先在 `~/.dsh/agents/` 创建它——本包的 setup 脚本已代劳。
- 预设依赖 `@deepseek-ai/dsh-agent-preset` 等 DSH 内置包，因此只适用于 DSH 桌面/CLI 运行时，不适用于纯 Node 环境。
- `list_agents` 从 DSH 0.2.2 起由 `@deepseek-ai/dsh-tool-subagent-control` 主插件注册，`dsh-tool-subagent-control/list-agents` 子路径已移除；0.1.1 删掉了该行，请勿在旧版 DSH 上使用 0.1.1（旧版需要单独的 list-agents 行）。

## 许可

MIT
