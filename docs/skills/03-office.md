---
description: "办公场景的 Codex Skill 推荐，覆盖 Word、Excel、PowerPoint、公开检索和知识提炼。"
---

# 办公与知识整理

先按实际交付物选入口。要生成文件就用文档、表格或演示文稿能力。需要查证或沉淀团队方法时，再加专门的检索和知识整理 Skill。

| 目标 | 优先查看 | 准备和验收 |
| --- | --- | --- |
| 修订合同范本、报告等 Word 初稿 | OpenAI **Documents** 插件中的文档能力 | 先用脱敏样稿。检查 `.docx` 能打开、标题样式和表格正确、指定范围之外的段落保持原样。 |
| 清理数据、用公式汇总 | OpenAI **Spreadsheets** 插件中的表格能力 | 先用 CSV 和一行手算结果。检查 `.xlsx` 原始数据、公式引用和总计。 |
| 做可编辑汇报 | OpenAI **Presentations** 插件中的演示能力 | 提供五页提纲和一份参考稿。打开 `.pptx` 检查主题、文字溢出和对象能否编辑。 |

这三个官方能力在支持的帐号和桌面端可从输入框选中对应插件。用本地样稿起步，使用云端编辑或公司网盘时另核账号权限和数据去向。 [OpenAI Office 文件与模板说明](https://help.openai.com/en/articles/20001278-creating-and-editing-documents-spreadsheets-and-presentations-with-chatgpt-work) · [站内演示文稿案例](../recipes/01-ppt-skill-walkthrough.md)

## AnySearch 做公开资料检索

适合需要批量找原始发布页和摘取网页信息的任务。候选为作者的 `anysearch-ai/anysearch-skill` 根目录 `SKILL.md`，文档版 `v3.1.1`。作者提供 Python、Node.js 等入口，支持匿名和 API Key 配额。查询词和提取 URL 会送到 AnySearch，使用密钥时随请求发出。当前额度和费率在接入前向服务方核对。 [作者 Skill](https://github.com/anysearch-ai/anysearch-skill/blob/v3.1.1/SKILL.md) · [服务定价](https://www.anysearch.com/pricing)

```text
使用 $anysearch 找三条公开的政府开放数据目录说明。
列出原始发布页、页面显示的日期和一条支持结论的证据。
打开不了或未标日期的页面保留状态。
```

抽查两条原始 URL 是否支持对应结论。准备新的来源材料时，先判断查询词和链接是否适合发给服务商。

## 仓颉 Skill 提炼可复用流程

适合从长资料中提取可复用的判断条件和流程。候选为 `kangarooking/cangjie-skill` 的根目录 `SKILL.md`，参照 `v2.5.0` 发行说明。先从本地 Markdown 样本开始，编译步骤使用 Python。音视频转写、OCR 或在线抓取所需服务和额度根据具体路线核查。 [发行说明](https://github.com/kangarooking/cangjie-skill/releases/tag/v2.5.0)

```text
使用 $cangjie-skill 阅读示例手册，只提取工单分流。
给出可定位来源、判断条件和一个 Skill 草稿，再用一正一反两个样例检查。
产物只写入 demo-output，等待审阅。
```

验收时看结果是否能回到原文依据，能否处理一个新的工单例子。第三方候选现阶段核对到作者资料，实际安装和结果需要分别验证。 [查找与预检流程](./01-find-and-use.md)
