<div align="center">

<a href="https://yuque.github.io/yuque-ecosystem/"><img src="https://avatars.githubusercontent.com/u/34602419?s=200&v=4" width="96" alt="Yuque logo"></a>

<h1>Yuque AI Ecosystem</h1>

Connect AI assistants to your [Yuque (语雀)](https://www.yuque.com/) knowledge base<br>MCP tools to read and write · YMD to write native rich text · Skills for everyday workflows.

[![Website][website-image]][website-url] [![Deploy][deploy-image]][deploy-url] [![npm][npm-image]][npm-url]

[Website](https://yuque.github.io/yuque-ecosystem/) · [Quick Start](#quick-start) · [Skills](#skills) · [YMD Syntax](https://yuque.github.io/yuque-ecosystem/ymd/) · [中文文档](./README.zh-CN.md)

<a href="https://yuque.github.io/yuque-ecosystem/"><img src=".github/assets/website.png" alt="Yuque AI Ecosystem website"></a>

</div>

## What's here

| Part | What it does | Where |
| :--- | :--- | :--- |
| **MCP Server** | 21 tools that let an AI assistant search, read, and write docs, books, notes, and boards | [yuque-mcp-server](https://github.com/yuque/yuque-mcp-server) · npm `yuque-mcp` |
| **YMD** | Yuque's rich-text markup for AI: Markdown first, plus a few tags for callouts, columns, cards, and other Yuque blocks | [Syntax reference](https://yuque.github.io/yuque-ecosystem/ymd/) · [benchmarks](https://github.com/yuque/yuque-syntax-harbor) |
| **Skills** | 8 workflows that combine the MCP tools for capturing, refining, searching, and maintaining knowledge | [`skills/`](./skills/) |
| **Website** | Product page and the online YMD reference | [`website/`](./website/) |

## Quick Start

**1. Get a token** at [Yuque Developer Settings](https://www.yuque.com/settings/tokens).

**2. Connect the MCP server.** One command writes a `yuque` entry into your client's config:

```bash
npx yuque-mcp install --token=YOUR_TOKEN --client=cursor
```

Supported clients: `claude-desktop` · `vscode` · `cursor` · `windsurf` · `cline` · `trae` · `qoder` · `opencode`. For Claude Code:

```bash
claude mcp add yuque -- npx -y yuque-mcp --token=YOUR_TOKEN
```

Other clients, team tokens, and private deployments are covered in the [MCP server docs](https://github.com/yuque/yuque-mcp-server#quick-start).

**3. Add the skills (optional).** Skills use the standard `SKILL.md` format. Copy them into your client's skills directory, for example in Claude Code:

```bash
git clone https://github.com/yuque/yuque-ecosystem.git
mkdir -p ~/.claude/skills && cp -r yuque-ecosystem/skills/* ~/.claude/skills/
```

Restart the client, then ask something like *"Search my Yuque for notes on canary releases"*.

## Skills

| Skill | Use it to | Say something like |
| :--- | :--- | :--- |
| [`daily-capture`](./skills/daily-capture/) | Jot down ideas, then group them into thematic notes | 记一下… · 整理一下我最近的想法 |
| [`reading-digest`](./skills/reading-digest/) | Turn an article into notes with key points, quotes, and action items | 帮我做阅读笔记 |
| [`note-refine`](./skills/note-refine/) | Clean up a rough draft into a structured doc, keeping your voice | 帮我整理一下这篇笔记 |
| [`knowledge-connect`](./skills/knowledge-connect/) | Find related docs and suggest cross-links | 帮我找找文档之间的关联 |
| [`style-extract`](./skills/style-extract/) | Build a profile of your vocabulary, sentences, and tone | 分析一下我的写作风格 |
| [`smart-search`](./skills/smart-search/) | Ask your knowledge base in plain language and get answers with sources | 搜一下我的文档 |
| [`smart-summary`](./skills/smart-summary/) | Summarize a doc or book in one line, key points, or detail | 帮我总结一下这篇文档 |
| [`stale-detector`](./skills/stale-detector/) | Spot outdated docs and suggest updates or archiving | 帮我检查哪些文档过期了 |

Each skill only assumes the `yuque-mcp` tools are available. Run `npm run check-skills` to validate frontmatter and tool references.

## YMD

YMD is the format the MCP server reads and writes by default. Anything Markdown can express stays Markdown; Yuque-only structures use a small, controlled set of tags:

```markdown
<callout kind="warning">
Freeze the code before the launch event.
</callout>
```

The [syntax reference](https://yuque.github.io/yuque-ecosystem/ymd/) lists every tag, attribute, and nesting rule. [yuque-syntax-harbor](https://github.com/yuque/yuque-syntax-harbor) compares YMD with Lake, JSON, and Directive Markdown on 51 real tasks.

## Development

```bash
npm install                  # installs the website workspace
npm run dev -w website       # http://localhost:5173/yuque-ecosystem/
npm run check-skills         # validate skills/
```

```
yuque-ecosystem/
├── skills/     # 8 SKILL.md workflows
├── website/    # product page + /ymd syntax reference (GitHub Pages)
└── scripts/    # skill validation
```

## License

MIT © [Yuque](https://www.yuque.com)

[website-image]: https://img.shields.io/badge/website-yuque.github.io-00B96B?style=flat-square
[website-url]: https://yuque.github.io/yuque-ecosystem/
[deploy-image]: https://img.shields.io/github/actions/workflow/status/yuque/yuque-ecosystem/deploy-website.yml?style=flat-square&label=deploy
[deploy-url]: https://github.com/yuque/yuque-ecosystem/actions/workflows/deploy-website.yml
[npm-image]: https://img.shields.io/npm/v/yuque-mcp?style=flat-square&label=yuque-mcp
[npm-url]: https://www.npmjs.com/package/yuque-mcp
