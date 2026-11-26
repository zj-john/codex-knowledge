---
description: "编程与测试场景的 Codex Skill 推荐，覆盖 React 性能审查、网页测试和项目交付标准。"
---

# 编程与测试

选型先看代码栈和证据。性能建议要能指到具体代码，网页测试要留下可重复的操作和观察结果。

| 目标 | 候选 | 适合从哪里试 |
| --- | --- | --- |
| 审查 React / Next.js 改动 | Vercel 的 `vercel-react-best-practices` | 一份页面 diff，检查请求瀑布、加载和渲染问题 |
| 重现本地网页的用户操作 | Microsoft 的 `playwright-cli` Skill | 一段本地表单流程，记录元素、操作和预期状态 |
| 落实团队自己的 PR 检查表 | 自建 [项目 Skill](./02-create-and-share.md) | 一个已有的评审样例，要求输出文件位置、建议和测试证据 |

## Vercel React Best Practices

作者源码在 `vercel-labs/agent-skills` 的 `skills/react-best-practices/SKILL.md`。规则审查可直接基于可读的仓库代码。要做构建、性能测量或浏览器验收，使用目标项目自己的工具和权限。 [Vercel 官方目录](https://vercel.com/docs/agent-resources/skills) · [作者 Skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md)

```text
选中 Vercel React Best Practices，审查当前页面的 diff。
优先查顺序请求和不必要的客户端代码。只列能用代码解释的问题，
附文件位置、原因和一步验证方法。先保持只读。
```

抽查一条建议，确认它对应当前代码，且能复现或解释对应影响。构建未跑过时，把建议和实测结果分开记录。

## Playwright CLI Skill

它随 Playwright CLI 提供，采用 Agent Skills 布局时可写入项目的 `.agents/skills/playwright-cli/`。前置条件是可用的 CLI、浏览器以及能访问的本地测试页。使用可公开的表单数据或本地测试账号。 [Microsoft Skill 指南](https://playwright.dev/agent-cli/skills) · [站内 Playwright MCP 案例](../recipes/03-playwright-mcp.md)

```text
选中 Playwright CLI Skill，打开本地测试表单。先用空白提交触发必填提示，
再补齐输入。记录两次结果和各自预期，截图只包含测试页面。
```

看截图、元素状态与执行记录是否一致。使用 CI 或共享测试环境时，先确认运行目录、网络权限和测试账号。两项候选来自维护方文档和公开入口，当前教程尚未实跑。 [查找与预检流程](./01-find-and-use.md)
