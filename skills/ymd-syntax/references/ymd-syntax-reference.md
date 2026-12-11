# YMD 语法参考

> 语法版本：YMD 0.8.9。本文只列 canonical syntax（规范写法）、公开字段和必要约束。

## 基础 Markdown

以下内容可以直接使用标准 Markdown 表达。

| Family | Public syntax | 说明 |
| --- | --- | --- |
| 文本 | plain text、`**bold**`、`*italic*`、`~~strikethrough~~` | 支持普通文本、加粗、斜体和删除线。 |
| `link` | `[text]\(href\)` | 链接地址不能为空。 |
| `code` | `` `inline code` `` | 按 CommonMark 选择足够长的反引号定界符，保留内容中的反引号。 |
| `p` | 普通段落；空段落使用额外空白行 | 样式使用受控 HTML；有锚点的空段落使用额外换行，其他位置可用显式 `<p></p>`。 |
| `h1` 到 `h6` | `# Heading` | 标题样式与自动编号见下文的块级属性。 |
| `quote` | `> quote` / `<blockquote><p>quote</p></blockquote>` | HTML 内容区使用显式标签；嵌套限制见下文。 |
| 有序、无序、任务列表 | ordered / unordered / task list；HTML 使用 `<ol><li>...</li></ol>`、`<ul><li>...</li></ul>` | 任务勾选状态使用 Markdown 写法，或 li 内的受控 checkbox。 |
| `table` | canonical HTML table；输入另接受 GFM / Markdown 管道表格 | 管道表格必须从文档最外层的行首开始，遵守下文的嵌套限制；分隔行不能缩进到代码块位置（相对列 4，制表符按 4 列步进、列表项按内容列起算）。输出统一为规范 HTML。复杂表格使用下文的 HTML 表格写法。 |
| `hr` | `---` | 表示水平分隔线。 |
| `image` | `![alt](src "title")` / `<img src="..." alt="..." title="..." width="238" height="80" />` | `alt` 与可选 `title` 独立；带宽度、高度或 HTML 上下文使用受控 `<img>`；`height` 为独立显示高度（px），省略时使用自然比例。 |
| `codeblock` | fenced code / `<pre><code class="language-js">...</code></pre>` | pre/code 中的实体解码一次，其余内容保持字面量；可选的 class 只允许单个 language-*。 |

非代码区域已闭合的 HTML 注释 `<!-- ... -->` 在写入时安全剥离（不激活内部伪标签，也不产生多余空段落）；未闭合的 `<!--` 会被拒绝。

## 文本样式

文本样式作用于局部文字。HTML 内容区的正文保持原样，样式使用 `<strong>`、`<em>`、`<del>`、`<u>` 和受控 `<font style="color:...;background-color:...;font-size:...">`；其中的星号、反引号不会再次解释为 Markdown。写入时，成对闭合且不带属性的 `<b>`、`<i>`、`<s>` / `<strike>`、`<ins>` 会兼容归一化为 `<strong>`、`<em>`、`<del>`、`<u>`；携带属性或未闭合的标签仍会被拒绝。

| 类型 | 成员 | Canonical syntax |
| --- | --- | --- |
| Markdown 文本样式 | 加粗、斜体、删除线 | `**bold**`、`*italic*`、`~~strikethrough~~` |
| 字号 | `fontSize` | `<span fontSize="24">`；仅允许 `12`、`13`、`14`、`15`、`16`、`19`、`22`、`24`、`29`、`32`、`40`、`48`（px）。HTML 内容区使用 `<font style="font-size:24px">`；省略表示沿用默认字号，显式 `15px` 会保留；其他值拒绝。 |
| HTML 文本样式 | `underline`、`textColor`、`backgroundColor`、`sup`、`sub` | `<span underline="true">`、`<span textColor="...">`、`<span backgroundColor="...">`、`<sup>`、`<sub>` |

文字颜色的受控 HTML 输入也支持 `<font style="color:#ff0000">词语</font>`，转换后规范化为 `<span textColor="#ff0000">词语</span>`。`font` 仅接受 `style` 属性，其中只允许 `color`、`background-color` 和上述枚举 `font-size`；不支持 `<font color="...">` 或任意 CSS。

文字渐变使用同一个 `span` 的 `textColor`，按渐变顺序填写逗号分隔的颜色。例如蓝色到粉色的双色渐变：

```html
<span textColor="#1677ff, #ff77ff">让知识流动起来</span>
```

这是同一段文字内部的连续渐变，不是拆成两个单色 `span`，也不使用 CSS `linear-gradient` 或 `background-clip`。

## 文本内元素

Inline elements 是文本流中的独立行内节点。

| Family | Public syntax | 边界 |
| --- | --- | --- |
| `link` | `[text]\(href\)` | 表达链接文字和目标地址。 |
| `code` | `` `inline code` `` | 只承诺当前受支持的 code span。 |

## 标题、段落与列表属性

标题、段落和列表项的属性使用以下受控 HTML 写法。全文读取默认不保留普通标题的锚点 `id`（普通标题输出 `#` 到 `######`）；带有对齐、缩进、自动编号或处于 HTML 内容区的标题仍输出 HTML 标签。写入标题锚点可使用 `<h1 id="anchor">标题</h1>`，也兼容历史 ATX 尾缀 `# 标题 {id="anchor"}`（`h1`–`h6`，尾缀前有空白，ID 非空且使用单引号或双引号）；其他花括号属性尾缀，以及转义、代码和显式 HTML 中的尾缀一律为正文。

| Attr family | 公开写法 | 语义 |
| --- | --- | --- |
| 标识 | `id` | 标题锚点。 |
| 样式 | `style="text-align:...;text-indent:..."` | 块内文本对齐与首行缩进。 |
| 自动编号 | `numbering` | 标题自动编号风格（`decimal` / `chinese` / `alpha-roman`）。 |

整段文字对齐使用 `style` 属性中的 `text-align`，例如 `<p style="text-align:right">段落</p>`。`text-align` 控制该块内部文本的水平对齐；`align` 不是可直接写入 YMD 的 HTML 属性，不支持 `<p align="right">`。

标题 `h1`–`h6`、段落和以下三类列表项均支持四种 `text-align` 值：`left`（左对齐）、`center`（居中）、`right`（右对齐）、`justify`（两端对齐）。标题的样式写在对应的 `h1`–`h6` 标签上；列表项的样式写在 `li` 上，不写在 `ol` / `ul` 容器上。

适用矩阵：

| Block | 支持的属性与样式 |
| --- | --- |
| `h1` 到 `h6` | `id`、`numbering` 属性；`style` 中的 `text-align`、`text-indent` |
| `p` | `style` 中的 `text-align`、`text-indent` |
| 有序列表项 | `<ol>` 内 `<li>` 的 `style` 中的 `text-align` |
| 无序列表项 | `<ul>` 内 `<li>` 的 `style` 中的 `text-align` |
| 任务列表项 | `<ul>` 内 `<li>` 的 `style` 中的 `text-align`；`li` 内使用受控 checkbox |
| 其他 block | 不支持 block attrs |

Canonical examples：

```md
<h2 id="sec-1" style="text-align:center">Title</h2>

<h2 id="sec-2" numbering="decimal">Title</h2>

<p style="text-align:right;text-indent:2em">Paragraph</p>

<ol><li style="text-align:center">Ordered item</li></ol>

<ul><li style="text-align:right">Unordered item</li></ul>

<ul><li style="text-align:left"><input type="checkbox" disabled checked />Task</li></ul>

<ul style="margin-left:2em"><li>Independently indented item</li></ul>
```

列表层级由 `ul/ol/li` 的嵌套与 `ul/ol` 上的受限 `margin-left` 共同表达：只接受 `0em`、`2em`、…、`16em`，每 2em 对应一个现有列表层级。根列表从零级加该偏移；嵌套列表从父项的下一级再加偏移，最终层级不得超过 8。该偏移用于独立缩进的首项和层级跳跃；不补造空父项，不开放其他 CSS，零偏移在 canonical 输出中省略。

标题自动编号由 `h1`–`h6` 上的 `numbering` 表达：规范输出为 `decimal`（多级数字 `1.` / `1.1.` / `1.1.1.`，语雀标题默认样式）、`chinese`（`一、` / `(一)` / `1.`）和 `alpha-roman`（`1.` / `a.` / `i.`）；写入另兼容布尔开关 `numbering="true"`（规范化为 `decimal`）与 `numbering="false"`（关闭编号并省略输出）。不带 `numbering` 的标题（如 `## 2. 需求背景`）将序号保留为字面文本，不隐式识别或剥离手写前缀；开启 `numbering` 时正文不应重复手写编号，且语雀仅在文档根层级渲染标题自动编号。

## 结构化内容

提示块、折叠块、分栏和表格使用以下专用标签。

表格兼容历史裸 Markdown 粗体：`<td>**文档版本**</td>` 及其带结构换行的写法按 Markdown 读取，规范输出为 `<td><p><strong>文档版本</strong></p></td>`。该入口只用于以裸文本开始、含 `**` 标记或其反斜杠转义写法的单元格；转义和行内代码不产生粗体。不含该标记的正文，以及以显式 HTML/YMD 标签开始的单元格沿用 HTML 语义，`<td><p>**文字**</p></td>` 中的星号仍为正文。

嵌套限制：表格、分栏、折叠块和数据表引用只能放在文档最外层；summary 只接受文本、文本样式与换行，不接受链接、行内代码或卡片。引用块可以包含提示块，但引用块中的引用块、提示块中的引用块或提示块均不支持。普通块卡片（含水平线、代码块和文本图）可放在文档最外层、单元格、分栏内部、折叠块正文，不能放在引用块或提示块中。不支持的组合不可使用。

| Family | Canonical syntax | 说明 |
| --- | --- | --- |
| `callout` | `<callout kind="info">...</callout>` | `kind` 支持 `info`、`success`、`warning`、`danger`、`tips`、`color1` 到 `color5`；写入另兼容 `> [!NOTE\|TIP\|IMPORTANT\|WARNING\|CAUTION]` 与 `:::note` / `:::info` / `:::color1`–`:::color5` 等指令写法。 |
| `details` | `<details><summary>...</summary>...</details>` | `summary` 表示折叠块标题，不能独立于 `details` 使用。 |
| `columns` | `<columns><column>...</column></columns>` | 只支持 `2`、`3`、`4` 列，无需指定列宽。 |
| `table` | `<table><colgroup><col width="187" /></colgroup><tr><td backgroundColor="#f5f5f5">...</td></tr></table>` | `td` 内可包含符合上述嵌套限制的块级内容；`colgroup` 可选，用于表达列宽。`rowHead="true"` / `colHead="true"` 分别启用首行/首列标题（默认配色）；`fitWidth="true"` 自适应容器宽度；`fullWidth="true"` 开启全宽展示（与 `fitWidth` 独立）；`tr height="95"` 保存显式行高（px 正整数）。开关省略或 `false` 表示关闭。单元格背景色使用 `td` 的 `backgroundColor` 属性，如 `backgroundColor="#f5f5f5"`，不使用 `bgcolor` 或 `style="background-color:..."`；可与 `colspan`、`rowspan` 合用。 |

## 卡片与引用

文档中的卡片与引用使用以下语法。

| 能力 | Public syntax | 边界 |
| --- | --- | --- |
| `codeblock` | fenced code block | 只承诺 `language + code`。 |
| `textDiagram` | fenced `mermaid` / `plantuml` / `flowchart` / `graphviz` | `puml` 可作为输入 alias，canonical output 为 `plantuml`。 |
| `hr` | `---` | 表示水平分隔线。 |
| `image` | Markdown image / controlled `<img>` | 只承诺 `src + independent alt + optional title + optional width/height`。 |
| `imageGallery` | `<image-gallery-card showType="imageFlow">...</image-gallery-card>` | 子图片使用 `<image-gallery-item/>`；只承诺图片资源、标题、跳转链接、原始尺寸和展示形态。 |
| `video` | `<video-card src="video://..." name="..." size="6912952"/>` | 已上传的本地视频，需要单独成块；只承诺视频资源定位、文件名和 byte 大小。 |
| `label` | `<label-card label="新增" colorIndex="2"/>` | `colorIndex` 是 `0` 到 `5` 的 palette index。 |
| `calendar` | `<calendar-card currentDate="2026-11" colorIndex="0"><calendar-event start="2026-11-10" end="2026-11-10" title="评测集评审"/></calendar-card>` | `currentDate` 为 `YYYY-MM`；事件必须是直接、自闭合的 `<calendar-event/>` 子标签，字段见下文。 |
| `dateCard` | `<date-card date="YYYY-MM-DD"/>` | 可嵌在文字中的本地日历日期；只承诺合法公历日期，不表达时间点或提醒。 |
| `mention` | `<mention-card name="张三" login="zhangsan" userId="10001"/>` | 可嵌在文字中的人员引用；只承诺显示名、登录名和正整数人员 ID。 |
| `checkIn` | `<check-in-card title="阅读后请点击打卡" buttonText="我已读"/>` | 需要单独成块的打卡卡片；当前只承诺无截止时间形态，以及可编辑的标题和按钮文案。 |
| `attachment` | `<attachment-title-card src="..." name="..." size="3564106" ext="pdf"/>` / `<attachment-card src="..." name="..." size="3564106" ext="pdf" mode="card|embed"/>` | 标题附件可嵌在文字中，卡片和内嵌附件需要单独成块；`src` 支持 HTTPS URL 或文档相对路径（`./assets/a.pdf`、`assets/a.pdf`、`../assets/a.pdf`），原样保存中文、空格和路径；相对路径禁止协议、绝对路径、反斜杠、查询/片段、空路径段及目录引用，所有 `src` 禁止首尾空白和控制字符；文件访问由宿主负责。 |
| `audio` | `<audio-card src="audio_inputs/.../sample.wav" name="sample-audio.wav" size="441233"/>` | 需要单独成块的本地音频卡片；只承诺音频定位、文件名和字节数。 |
| `vote` | `<vote-card voteId="..." type="single" title="..." deadline="...">...</vote-card>` | 需要单独成块的单选投票；直接子项使用 `<vote-option id="..." value="..."/>`，保留投票与选项 identity、标题、截止时间和选项顺序。 |
| `external link` | `<link-title-card src="..." title="..."/>` / `<link-card src="..." title="..."/>` | 外部网页的行内标题和块级卡片形态；只承诺 HTTP(S) 地址和可选展示标题。 |
| `math` | `<math-card code="\sum_{i=0}^n i^2"/>` | 可嵌在文字中的数学公式；写入另兼容 `$...$` 与 `$$...$$`（块级归一化为居中段落），`code` 表达单行 LaTeX 源码，不能包含未转义 `%` 行尾注释或空公式。 |
| `lockedtext` | `<locked-text-card/>` | 需要单独成块的加密文本只读标记；不包含密文、明文或密码，不能通过此标签创建、解密或修改加密内容。 |
| `page` | `<page-title-card src="..." title="..."/>` / `<page-card src="..." mode="card|embed" title="..."/>` | 只表达语雀页面引用和显示形态；不读取嵌入文档正文。 |
| `board` | `<board-card src="board://resource-id"/>` | 支持纯引用（默认读取形式）以及成对标签内的 textDSL / JSON 资源内容，详见下文。 |
| `dataTable` | `<data-table-card src="data-table://sheet-id"/>` | 引用已有数据表；标签不包含字段、记录或视图，不能通过此标签直接读取、编辑或创建表内数据。 |

### 日历事件 calendar-event

`calendar-event` 通过属性表达日程，不使用 `date` 属性，也不把标题写在标签正文中。

| 字段 | 说明 |
| --- | --- |
| `start` | 必填，开始日期，格式为 `YYYY-MM-DD`，必须是合法公历日期。 |
| `end` | 可选，结束日期，格式同 `start`，不得早于开始日期；省略时等于 `start`。单日事件可显式填写相同的起止日期。 |
| `title` | 可选，日程标题，单行文本，例如 `title="评测集评审"`。 |
| `desc` | 可选，日程说明，单行文本。 |
| `id` | 可选，事件标识；省略时自动分配。 |
| `colorIndex` | 可选，事件配色索引，整数 `0` 到 `5`，默认 `0`。 |

## 只读占位符

只读 placeholder 包括：

```html
<unknown-card cardName="..."/>
<unknown-card cardName="..." src="..."/>
<unknown-block nodeName="..."/>
<unknown-inline nodeName="..."/>
```

这些标签表示当前语法不支持的内容，仅供只读展示，不能用来创建或编辑其中的内容。

## 画板引用与单文件表示

画板支持纯引用以及在成对 `<board-card>` 标签内直接保存 textDSL 或完整 JSON 内容。

### 纯引用写法

```html
<board-card src="board://resource-id"/>
```

- `src` 必须是 `board://<resource-id>` 形式的画板资源定位符，默认文档读取会输出纯引用形式。
- 纯引用标签不包含画板图元；编辑既有文档时原样保留即可维持原画板，修改或新建已有画板内容也可通过专门的资源工具处理。

### 内嵌文本 DSL（`format="text"`）

````ymd
<board-card src="board://plan" format="text" language="mindmap">
```mindmap
- 产品规划
    - 用户研究
    - 路线图
```
</board-card>
````

- 必填 `src`、`format="text"`、`language`。`language` 支持 `flowchart`、`mindmap`、`architecturediagram`，必须与围栏代码语言一致。
- 仅接受单个围栏代码块，不能混入额外正文或第二个代码块；转换失败整体拒绝。

### 完整 JSON 表示（`format="json" version="1"`）

````ymd
<board-card src="board://plan" format="json" version="1">
```json
{
  "card": { "type": "block", "name": "board" },
  "value": { "id": "plan", "diagramData": { "body": [] } }
}
```
</board-card>
````

- 必填 `src`、`format="json"`、`version="1"`，围栏语言固定为 `json`。
- JSON 顶层只包含 `card` 和 `value`；`card.type` 必须为 `"block"`，`card.name` 为 `"board"`、`"mindmap"` 或 `"flowchart2"`，`value.id` 必须与 `src` 的资源标识一致，`value.diagramData.body` 必须为数组。
- 用于保存无法由文本 DSL 完整表达的复杂画板图元、样式或视口信息。

## 画板文本语法

当前支持三种文本 DSL。

### `flowchart`

定位：Mermaid-like 流程图文本。

示例：

```text
A([开始]) --> B[步骤]
B -->|条件成立| C{判断}
```

契约：

- 可省略开头的 `graph TD`。
- 支持普通步骤、开始 / 结束样式节点、判断节点和有向边。
- 边标签可选。

### `mindmap`

定位：缩进列表树。

示例：

```text
- 产品规划
    - 用户研究
        - 用户访谈
```

契约：

- 输入兼容 2 个或 4 个空格表示一层缩进，同一份 DSL 内应保持同一种缩进单位。
- canonical output 使用 `-` 和 4 个空格缩进。
- 输入可兼容 `+`、`-`、`*` 列表符。

### `architecturediagram`

定位：层 / 分组 / 节点的三层列表。

示例：

```text
+ 应用层
    - 用户域
        * 登录服务
```

契约：

- 第一层（层）以 `+ ` 开头，第二层（分组）以 4 个空格加 `- ` 开头，第三层（节点）以 8 个空格加 `* ` 开头。

## 不可写内容与降级

- 只使用本文列出的语法、字段和嵌套方式，不依赖未列出的属性被保留。
- 只读占位符不能作为可编辑内容使用。
- 加密文本标记和数据表引用不包含其背后的完整内容；不能通过修改标签直接编辑这些内容。
