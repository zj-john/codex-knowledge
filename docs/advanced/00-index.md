---
pageClass: cg-directory
description: "从管理长任务上下文，到设置项目规则、接入工具和自动化，再到团队协作与排障。"
permalink: /advanced/
---

# 进阶教程

<SectionIntro section="advanced" />

适合已经 [完成并验收过一个任务](../start/08-task-execution.md) 的读者。沿着同一个团队项目练习，先学会保留关键决定，再把常用规则和流程固定下来。

## 管理对话和上下文

1. [在侧窗聊天并把结论加到任务](./14-side-chat.md)，让当前任务继续推进。
2. [引用其他对话](./15-reference-chats.md)，复用已经确认的决定。
3. [线程、工作树和 Subagent](./08-thread-management.md)，在合适的工作位置拆开并行任务。
4. [Codex Memories](./12-memories.md)，了解哪些经验可以跨任务使用。
5. [费用、上下文和用量](./01-cost-context.md)，从实际用量和输入范围排查长任务开销。

练习时用一个新聊天引用旧决定，确认它能说出引用依据。涉及并行改代码时，检查两个任务的工作目录和改动归属。

## 建立项目规则和权限

1. [用 AGENTS.md 写项目规则](./02-agents-md.md)。
2. [看懂应用的权限模式](./04-permissions-security.md)。
3. [理解沙盒与审批](./07-sandbox-approvals.md)。
4. [用 config.toml 调整项目或个人配置](./09-config-toml.md)。

练习时写一条可检查的规则，例如变更文档后先跑链接检查。再用普通权限执行一次，确认规则和权限各自在哪一步生效。

## 接入工具与自动化

1. [理解 Skills、Plugins 与 MCP 的分工](./03-skills-plugins-mcp.md)。需要实际查找或编写 Skill 时，进入 [Skill 专题](../skills/00-index.md)。
2. [用 Browser Use 操作和验收网页](./17-browser-use.md)。
3. [用 Computer Use 操作桌面应用](./16-computer-use.md)。
4. [用定时任务反复执行稳定流程](./05-automation.md)。
5. [用 Hooks 响应任务生命周期事件](./06-hooks.md)。

先手工跑通一次，把输入、结果和失败时的处理方式写明，再让稳定流程按时间重复运行。

## 团队协作和排障

- [团队实践](./10-team-playbook.md)，约定成员如何使用项目规则、权限和交付检查。
- [排障手册](./11-troubleshooting.md)，按现象定位登录、工具、权限和项目配置问题。
- [Computer History](./13-computer-history.md)，按需查回 macOS 上最近看过的内容。
