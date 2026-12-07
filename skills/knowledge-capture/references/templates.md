# Knowledge Capture Templates

One section per document type. Read only the section you need. Every section heading inside a template is optional: drop it when the material has nothing for it.

Placeholders are in `[方括号]`. Never fill a placeholder with invented content: leave it out, or write `待定`.

## 决策记录 Decision Record

Title: `[决策主题]`, e.g. `选用 PostgreSQL 作为订单库`

```markdown
> 状态：已决定 / 待定 · 日期：YYYY-MM-DD · 参与人：[姓名]

## 背景

[为什么需要做这个决定，当时的约束是什么]

## 决定

[一两句话写清楚决定了什么]

## 备选方案

| 方案 | 优点 | 缺点 | 为什么没选 |
|---|---|---|---|
| [方案 A] | | | |

## 理由

[为什么选这个，关键依据]

## 影响

[这个决定带来的后续工作、限制或风险]
```

## 操作手册 How-to

Title: `如何[完成某事]`, e.g. `如何在本地启动支付服务`

~~~markdown
[一句话说明这份手册解决什么问题、适用于什么场景]

## 前置条件

- [需要的权限、工具、版本]

## 步骤

1. [步骤]

   ```bash
   [原样复制的命令]
   ```

2. [步骤]

## 验证

[怎么确认做成功了，预期看到什么]

## 常见问题

**[现象或报错原文]**

[原因和解决办法]
~~~

## FAQ

Title: `[主题] 常见问题`

```markdown
[一句话说明这份 FAQ 覆盖的范围]

## [问题，用提问者的原话]

[答案。先给结论，再补充说明]

## [问题]

[答案]
```

Only include questions that have a settled answer. Unanswered questions go in a final `## 待解答` section.

## 会议纪要 Meeting Notes

Title: `YYYY-MM-DD [会议主题]`

```markdown
> 日期：YYYY-MM-DD · 参与人：[姓名] · 记录人：[姓名]

## 结论

- [已达成一致的结论]

## 行动项

| 事项 | 负责人 | 截止时间 |
|---|---|---|
| [具体要做的事] | [姓名 / 待定] | [日期 / 待定] |

## 讨论要点

- [议题]：[主要观点和分歧]

## 待解决问题

- [还没有结论的问题]
```

Put conclusions and action items first: that is what readers come back for.

## 阅读笔记 Reading Notes

Title: `阅读笔记：[原文标题]`

```markdown
> 来源：[原文标题](链接) · 作者：[作者] · 阅读日期：YYYY-MM-DD

## 一句话总结

[这篇文章的核心价值]

## 核心观点

1. **[观点]**：[作者的论证，2-3 句]

## 金句摘录

> [原文原句，一字不改]

## 对我有用的

- [可以落地的行动，或与已有知识的关联]

## 疑问

- [读完仍有疑问、值得继续探究的问题]
```

Quotes must be exact. Core points reflect the author's intent, not your interpretation; put your own takes under `对我有用的` or `疑问`.

## 复盘 Retrospective

Title: `[事件或项目] 复盘`, with a date prefix for incidents: `YYYY-MM-DD [事件] 复盘`

```markdown
> 时间：YYYY-MM-DD ~ YYYY-MM-DD · 影响：[范围和程度]

## 经过

| 时间 | 事件 |
|---|---|
| HH:MM | [发生了什么] |

## 原因

[直接原因和根本原因，分开写]

## 做得好的

- [保留下来的做法]

## 要改进的

| 改进项 | 负责人 | 截止时间 |
|---|---|---|
| [具体措施] | [姓名 / 待定] | [日期 / 待定] |
```

Blameless: describe what the system and process allowed, not who made the mistake.

## 主题笔记 Topic Note

Title: `[主题]`

```markdown
[一段话说明这个主题是什么、为什么重要]

## [子主题]

[解释，配例子]

## 相关文档

- [文档标题](链接)
```

Use when the material is explanatory knowledge that fits no other type.
