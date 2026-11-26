---
description: "用 Codex 侧窗聊天追问细节，并把有用结论通过添加到任务送回主任务。"
---

# 在侧窗聊天，再把结论加到任务

Codex 正在迁移文档索引，你想问“这条旧路由为什么需要保留”。可以在侧窗里围绕这一段追问。主任务继续推进，等你确认了结论，再把需要行动的部分带回主任务。

## 从主任务开一个侧窗

1. 打开原任务。在输入框输入 `/side`，从斜杠菜单选择侧窗聊天，再输入问题。界面也可能提供从回复中选中一段文字后打开侧窗的操作，如 **Ask in side chat（在侧窗中询问）**。从选中文字进入时，侧聊更容易定位你在问哪一句。
2. 想让侧窗用普通 Chat 解释选中的内容，可以在有 **More details（更多细节）** 的桌面版本选择这个入口。输入一句独立的问题，等侧窗回答后再决定是否把结论带回去。

```text
只解释这条旧路由的用途。请指出一个真实会受影响的入口，最后用一句话总结建议。
```

![OpenAI 官方移动端示例，选中文字后出现 Ask in side chat](https://learn.chatgpt.com/images/blog/mastering-codex-remote-side-chat.jpg)

上图是 OpenAI 官方移动端示例。桌面端的位置和操作名称以当前界面为准。

## 用 Add to task 把结果带回去

1. 使用 More details 打开的 Chat 侧窗得到有用回复后，点当前界面提供的 **Add to task（添加到任务）**。
2. 回到原任务，检查输入框是否出现侧聊引用。追加一句你希望主任务采取的动作，再发送。主任务正在运行时，按 [任务纠偏](../start/17-steer-running-task.md) 决定何时送达。
3. 如果侧窗没有 Add to task，把决定、证据位置和下一步复制回主任务即可。侧聊记录留在侧窗，你决定主任务应当采用哪些信息。

```text
采用侧窗结论。保留旧路由作为跳转入口，检查首页和目录页是否都指向新位置。
请在主任务交付里列出验证结果。
```

## 怎么确认加进去了

发送前看主任务输入框的引用，发送后看消息是否出现在主任务，以及 Codex 是否按你写的动作继续。若只是想复用另一个独立任务里的决定，可以直接 [引用其他对话](./15-reference-chats.md)。

官方参考（2026-11-25 核对）[侧聊示例](https://learn.chatgpt.com/blog/mastering-codex-remote-for-engineering#3-use-side-chats-as-a-branch-of-thought) · [桌面端斜杠命令](https://learn.chatgpt.com/docs/app/slash-commands) · [Quick Chat 与 Codex](https://learn.chatgpt.com/docs/projects?surface=app#use-quick-chat-for-a-quick-question)
