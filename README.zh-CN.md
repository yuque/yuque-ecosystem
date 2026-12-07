<div align="center">

<a href="https://yuque.github.io/yuque-ecosystem/"><img src="https://avatars.githubusercontent.com/u/34602419?s=200&v=4" width="96" alt="语雀 logo"></a>

<h1>Yuque AI Ecosystem</h1>

让 AI 助手连上你的[语雀](https://www.yuque.com/)知识库<br>MCP 负责读写 · Skills 覆盖日常场景 · YMD 写出语雀原生富文本。

[![Website][website-image]][website-url] [![Deploy][deploy-image]][deploy-url] [![npm][npm-image]][npm-url]

[官网](https://yuque.github.io/yuque-ecosystem/) · [快速开始](#快速开始) · [Skills](#skills) · [YMD 语法](https://yuque.github.io/yuque-ecosystem/ymd/) · [English](./README.md)

<a href="https://yuque.github.io/yuque-ecosystem/"><img src=".github/assets/website.png" alt="Yuque AI Ecosystem 官网首页"></a>

</div>

## 仓库里有什么

| 部分 | 作用 | 位置 |
| :--- | :--- | :--- |
| **MCP Server** | 21 个工具，让 AI 搜索、读取、创建和更新文档、知识库、小记与画板 | [yuque-mcp-server](https://github.com/yuque/yuque-mcp-server) · npm `yuque-mcp` |
| **Skills** | 8 个工作流，把 MCP 工具编排成记录、整理、检索、维护知识的场景 | [`skills/`](./skills/) |
| **YMD** | 语雀为 AI 设计的富文本标记：Markdown 打底，用少量标签表达提示块、分栏、卡片等语雀组件 | [语法参考](https://yuque.github.io/yuque-ecosystem/ymd/) · [评测](https://github.com/yuque/yuque-syntax-harbor) |
| **官网** | 产品介绍页与在线 YMD 语法参考 | [`website/`](./website/) |

## 快速开始

**1. 获取 Token**：在[语雀开发者设置](https://www.yuque.com/settings/tokens)里创建。

**2. 接入 MCP Server**：一条命令把 `yuque` 写进客户端配置：

```bash
npx yuque-mcp install --token=YOUR_TOKEN --client=cursor
```

支持的客户端：`claude-desktop` · `vscode` · `cursor` · `windsurf` · `cline` · `trae` · `qoder` · `opencode`。Claude Code 用自带命令：

```bash
claude mcp add yuque -- npx -y yuque-mcp --token=YOUR_TOKEN
```

其他客户端、团队 Token 和私有部署的配置见 [MCP Server 文档](https://github.com/yuque/yuque-mcp-server/blob/main/README.zh-CN.md)。

**3. 安装 Skills（可选）**：Skills 是标准 `SKILL.md` 格式，复制到客户端的 skills 目录即可。以 Claude Code 为例：

```bash
git clone https://github.com/yuque/yuque-ecosystem.git
mkdir -p ~/.claude/skills && cp -r yuque-ecosystem/skills/* ~/.claude/skills/
```

重启客户端，试试问它「搜一下我的文档里关于灰度发布的内容」。

## Skills

| Skill | 用途 | 可以这样说 |
| :--- | :--- | :--- |
| [`daily-capture`](./skills/daily-capture/) | 随手记录想法，定期归类成主题笔记 | 记一下… · 整理一下我最近的想法 |
| [`reading-digest`](./skills/reading-digest/) | 把文章提炼成阅读笔记：核心观点、金句、行动项 | 帮我做阅读笔记 |
| [`note-refine`](./skills/note-refine/) | 把粗糙草稿整理成结构清晰的文档，保留原有表达 | 帮我整理一下这篇笔记 |
| [`knowledge-connect`](./skills/knowledge-connect/) | 找出相关文档，建议交叉链接 | 帮我找找文档之间的关联 |
| [`style-extract`](./skills/style-extract/) | 分析用词、句式和语气，生成个人文风画像 | 分析一下我的写作风格 |
| [`smart-search`](./skills/smart-search/) | 用自然语言问自己的知识库，回答附带来源 | 搜一下我的文档 |
| [`smart-summary`](./skills/smart-summary/) | 按一句话、要点、详细三档总结文档或知识库 | 帮我总结一下这篇文档 |
| [`stale-detector`](./skills/stale-detector/) | 找出过时文档，给出更新或归档建议 | 帮我检查哪些文档过期了 |

每个 Skill 只依赖 `yuque-mcp` 提供的工具。用 `npm run check-skills` 校验 frontmatter 和工具引用。

## YMD

YMD 是 MCP Server 默认读写的格式。Markdown 能表达的内容保持 Markdown，语雀特有的结构用一小组受控标签：

```markdown
<callout kind="warning">
注意：发布会前请冻结代码。
</callout>
```

全部标签、属性和嵌套规则见[在线语法参考](https://yuque.github.io/yuque-ecosystem/ymd/)。[yuque-syntax-harbor](https://github.com/yuque/yuque-syntax-harbor) 在 51 个真实任务上对比了 YMD、Lake、JSON 和 Directive Markdown。

## 开发

```bash
npm install                  # 安装官网 workspace 依赖
npm run dev -w website       # http://localhost:5173/yuque-ecosystem/
npm run check-skills         # 校验 skills/
```

```
yuque-ecosystem/
├── skills/     # 8 个 SKILL.md 工作流
├── website/    # 官网 + /ymd 语法参考（GitHub Pages）
└── scripts/    # Skills 校验脚本
```

## 许可证

MIT © [Yuque](https://www.yuque.com)

[website-image]: https://img.shields.io/badge/website-yuque.github.io-00B96B?style=flat-square
[website-url]: https://yuque.github.io/yuque-ecosystem/
[deploy-image]: https://img.shields.io/github/actions/workflow/status/yuque/yuque-ecosystem/deploy-website.yml?style=flat-square&label=deploy
[deploy-url]: https://github.com/yuque/yuque-ecosystem/actions/workflows/deploy-website.yml
[npm-image]: https://img.shields.io/npm/v/yuque-mcp?style=flat-square&label=yuque-mcp
[npm-url]: https://www.npmjs.com/package/yuque-mcp
