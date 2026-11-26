---
description: "视频制作场景的 Codex Skill 推荐，覆盖 ChatCut 口播粗剪、HyperFrames 动画和 Remotion 模板。"
---

# 视频制作

只有录好的素材时，先做剪切、字幕和时间线。已有脚本、数据或前端组件时，可以先生成一段可重复渲染的原型。

| 目标 | 候选 | 第一份产物 |
| --- | --- | --- |
| 把一段口播做成可手工微调的粗剪 | ChatCut `talking-head-guide` | 时间线、字幕与短预览 |
| 把 HTML、图表或页面效果渲染成视频 | HyperFrames `hyperframes` | HTML 源文件和一段 MP4 |
| 用 React 做可由参数驱动的系列视频 | `remotion-best-practices` | 有参数入口的 React composition 和预览 |

## ChatCut 做口播粗剪

厂商提供 Codex 插件和 ChatCut Desktop 的本地 MCP。Desktop 支持 macOS 13+ 或 Windows 10+ x64。接入前确认是本地导入还是托管项目，分别核对素材去向、登录、字幕或生成素材的服务和额度。 [厂商插件](https://chatcut.io/chatgpt-plugin) · [Skill 目录](https://chatcut.io/docs/skills-overview) · [用量规则](https://chatcut.io/docs/credits-policy)

```text
用 ChatCut 处理 30 秒公开口播样片。保留原素材，去掉明显空白停顿，
生成中文字幕，交付可编辑时间线和一段预览。出现付费生成、
额外上传或发布步骤时先停下来说明。
```

复听剪切点前后有没有丢字，抽查字幕的起止时间，再看草稿是否可以继续编辑。

## HyperFrames 做 HTML 视频

候选来自 HeyGen 的 `heygen-com/hyperframes`，入口为 `skills/hyperframes/SKILL.md`。其 CLI 文档要求 Node.js 22+ 和 FFmpeg。用已提供的字体和素材做小样，生成语音、画面等外部服务另核账号、资料和额度。 [作者 Skill](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md) · [站内 HyperFrames 案例](../recipes/04-hyperframes-animation.md)

```text
选中 HyperFrames，用本地三组样例数值做一段 8 秒柱状图动画。
输出 HTML 源文件和 MP4，呈现标题、单位和来源。只用我给的素材。
```

查看起止画面和最终柱形数值，核对 MP4 时长、尺寸和字体，并用同一份源文件复渲染一次。

## Remotion 做可复用的 React 视频

候选为 Remotion 官方 `remotion-best-practices`。在项目的版本和依赖约束下运行，准备 Node.js、包管理器及当前渲染工具所需的浏览器环境。先用本地素材，商业使用前按 [Remotion 许可页](https://www.remotion.dev/license) 核对组织适用条件。 [Remotion 官方 Agent Skills](https://www.remotion.dev/docs/agents/skills)

```text
选中 Remotion Best Practices，做一段 10 秒片头。
标题、主题色和图片设为可替换参数。用两套样例输入各渲染一帧，
再导出默认的短预览。按本地项目既有依赖运行。
```

换标题和颜色后，检查布局、时长和动画节奏能否保留。候选的运行条件来自维护方说明，尚未针对当前环境运行。 [查找与预检流程](./01-find-and-use.md)
