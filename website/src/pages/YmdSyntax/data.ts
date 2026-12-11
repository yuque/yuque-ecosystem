// YMD 语法参考的数据源。
// 内容以 YMD 0.8.9 公开语法规范与 yuque/yuque-syntax-harbor 的 ymd-syntax-reference.md 为准，
// 示例取自该仓库 tasks/ymd 下的公开参考答案。更新语法时只改这个文件。

export const SYNTAX_VERSION = 'YMD 0.8.9'
export const SOURCE_URL =
  'https://github.com/yuque/yuque-syntax-harbor/blob/main/agents/pi-syntax/skills/ymd-syntax/references/ymd-syntax-reference.md'
export const HARBOR_URL = 'https://github.com/yuque/yuque-syntax-harbor'

export interface Entry {
  id: string
  /** 标签或语法名，等宽显示 */
  name: string
  title: string
  /** 行内 / 独立成块 等位置约束；来源未说明时留空 */
  placement?: string
  purpose: string
  example: string
  notes: string[]
}

export interface Group {
  id: string
  title: string
  intro: string
  entries: Entry[]
}

export interface Row {
  name: string
  syntax: string
  note: string
}

export const principles = [
  {
    title: 'Markdown 优先',
    desc: '标题、列表、加粗、链接、代码块等能用标准 Markdown 表达的内容，一律用标准 Markdown。',
  },
  {
    title: '不够用时才加标签',
    desc: '提示块、分栏、卡片这类 Markdown 没有的结构，用专用标签表达，例如 <callout>、<columns>、<label-card/>。',
  },
  {
    title: '标签是受控的',
    desc: '只使用本页列出的标签、属性和嵌套方式。未列出的属性不保证被保留，也不接受任意 HTML 或 CSS。',
  },
]

export const basics: Row[] = [
  { name: '文本', syntax: '**bold**  *italic*  ~~strikethrough~~', note: '加粗、斜体、删除线。' },
  { name: '链接', syntax: '[text](href)', note: '链接地址不能为空。' },
  {
    name: '行内代码',
    syntax: '`inline code`',
    note: '内容含反引号时，按 CommonMark 选择足够长的反引号定界符。',
  },
  {
    name: '段落',
    syntax: '普通段落',
    note: '空段落用额外空白行表示；其他位置可用显式 <p></p>。',
  },
  { name: '标题', syntax: '# Heading', note: 'h1 到 h6。需要自动编号、对齐或锚点时见「块级属性」。' },
  {
    name: '引用',
    syntax: '> quote',
    note: 'HTML 内容区内使用 <blockquote><p>quote</p></blockquote>。',
  },
  {
    name: '列表',
    syntax: '1. item  /  - item  /  - [x] task',
    note: 'HTML 内容区内使用 <ol><li>…</li></ol>、<ul><li>…</li></ul>。',
  },
  {
    name: '表格',
    syntax: '| a | b |',
    note: '输入接受 GFM 管道表格，但必须从文档最外层的行首开始；输出统一为规范 HTML 表格。合并单元格、列宽、背景色见 <table>。',
  },
  { name: '分隔线', syntax: '---', note: '水平分隔线。' },
  {
    name: '图片',
    syntax: '![alt](src "title")',
    note: 'alt 与可选的 title 相互独立。需要指定宽度或高度时使用 <img>。',
  },
  {
    name: '代码块',
    syntax: '```js … ```',
    note: '只保留语言和代码。HTML 内容区内使用 <pre><code class="language-js">…</code></pre>。',
  },
]

export const groups: Group[] = [
  {
    id: 'text-style',
    title: '文本样式',
    intro: '作用于局部文字。加粗、斜体、删除线用 Markdown；下划线、字号、颜色、上下标用受控 HTML。',
    entries: [
      {
        id: 'font-size',
        name: 'fontSize',
        title: '字号',
        placement: '行内',
        purpose: '设置局部文字的像素字号。',
        example: '<span fontSize="24">重点结论</span>',
        notes: [
          '仅允许 12、13、14、15、16、19、22、24、29、32、40、48（单位 px，属性不写单位）。',
          '表格单元格等 HTML 内容区输出 <font style="font-size:24px">重点结论</font>。',
          '省略表示沿用默认字号，显式 15px 会保留；其他数值、小数或非 px 单位会被拒绝。',
        ],
      },
      {
        id: 'span',
        name: '<span>',
        title: '下划线、文字颜色、背景色',
        placement: '行内',
        purpose: '给一段文字加下划线、文字颜色或背景色，也可与 fontSize 组合使用。',
        example:
          '文档将在<span underline="true" textColor="#1677ff" backgroundColor="#fff566">今天 18:00</span>恢复编辑。',
        notes: [
          '属性名是 underline、textColor、backgroundColor，不是 CSS。',
          '输入也接受 <font style="color:#ff0000">词语</font>，转换后规范化为 <span textColor="#ff0000">。',
          '<font> 只接受 style 属性，且只允许 color、background-color 和上述枚举 font-size；不支持 <font color="…"> 或任意 CSS。',
        ],
      },
      {
        id: 'gradient',
        name: 'textColor="a, b"',
        title: '文字渐变',
        placement: '行内',
        purpose: '同一段文字内部的连续渐变色。',
        example: '<span textColor="#1677ff, #ff77ff">让知识流动起来</span>',
        notes: [
          '在同一个 span 的 textColor 里按渐变顺序填写逗号分隔的颜色。',
          '不要拆成多个单色 span，也不要使用 CSS linear-gradient 或 background-clip。',
        ],
      },
      {
        id: 'sup-sub',
        name: '<sup> <sub>',
        title: '上标与下标',
        placement: '行内',
        purpose: '表达上标和下标文字。',
        example: 'E = mc<sup>2</sup>，H<sub>2</sub>O',
        notes: ['复杂公式请使用 <math-card/>。'],
      },
      {
        id: 'html-inline',
        name: '<strong> <em> <del> <u>',
        title: 'HTML 内容区里的文本样式',
        placement: '行内',
        purpose: '在表格单元格等 HTML 内容区内表达加粗、斜体、删除线和下划线。',
        example: '<td><strong>负责人</strong>：<em>待定</em></td>',
        notes: [
          'HTML 内容区里的星号、反引号是字面量，不会再被解释为 Markdown。',
          '写入时，不带属性的 <b>、<i>、<s> / <strike>、<ins> 会兼容归一化为 <strong>、<em>、<del>、<u>。',
          '非代码区已闭合的 HTML 注释 <!-- ... --> 会在写入时安全剥离；未闭合的 <!-- 会被拒绝。',
        ],
      },
    ],
  },
  {
    id: 'block-attrs',
    title: '块级属性',
    intro:
      '标题、段落和列表项可以带自动编号、锚点、对齐和缩进。全文读取默认省略普通标题的锚点 id；带样式、自动编号或位于 HTML 内容区的标题会输出 HTML。',
    entries: [
      {
        id: 'heading-attrs',
        name: '<h1> – <h6>',
        title: '标题自动编号、锚点与对齐',
        purpose: '给标题开启自动编号、加锚点 id，或设置对齐与首行缩进。',
        example: `<h2 id="sec-1" style="text-align:center">背景</h2>

<h2 numbering="decimal">项目目标</h2>`,
        notes: [
          'numbering 支持 decimal（1. / 1.1.）、chinese（一、 / (一)）和 alpha-roman（1. / a. / i.）；写入也接受 numbering="true" / "false"。',
          '开启 numbering 时正文不要重复手写编号；自动编号只在文档根层级渲染，未声明 numbering 的标题序号按字面文本保留。',
          'style 里只允许 text-align（left、center、right、justify）和 text-indent。',
          '写入锚点 id 也兼容历史 ATX 尾缀 # 标题 {id="sec-1"}；其他花括号属性尾缀按正文处理。',
        ],
      },
      {
        id: 'p-attrs',
        name: '<p>',
        title: '段落对齐与首行缩进',
        purpose: '控制整段文字的水平对齐和首行缩进。',
        example: '<p style="text-align:right;text-indent:2em">这是正文第一段。</p>',
        notes: ['不支持 <p align="right">，对齐必须写在 style 的 text-align 里。'],
      },
      {
        id: 'li-attrs',
        name: '<li>',
        title: '列表项对齐与任务勾选',
        purpose: '设置单个列表项的对齐；任务列表在 li 内使用受控 checkbox。',
        example: `<ol><li style="text-align:center">有序项</li></ol>

<ul><li style="text-align:left"><input type="checkbox" disabled checked />已完成的任务</li></ul>`,
        notes: ['样式写在 li 上，不写在 ol / ul 容器上。', '列表项只支持 text-align，不支持 text-indent。'],
      },
      {
        id: 'list-indent',
        name: 'margin-left',
        title: '列表层级偏移',
        purpose: '表达独立缩进的首项或跳级的列表层级。',
        example: '<ul style="margin-left:2em"><li>独立缩进的列表项</li></ul>',
        notes: [
          '只写在 ul / ol 上，只接受 0em、2em … 16em，每 2em 对应一个列表层级。',
          '嵌套列表从父项的下一级再加偏移，最终层级不得超过 8。',
          '不开放其他 CSS；零偏移在规范输出中省略。',
        ],
      },
    ],
  },
  {
    id: 'structure',
    title: '结构化内容',
    intro: '提示块、折叠块、分栏和复杂表格。这四类是 Markdown 最容易丢掉的结构，也是嵌套限制最多的地方。',
    entries: [
      {
        id: 'callout',
        name: '<callout>',
        title: '提示块',
        purpose: '突出显示一段提醒、警告或技巧。',
        example: `<callout kind="warning">
注意：发布会前请冻结代码。
</callout>`,
        notes: [
          'kind 取值：info、success、warning、danger、tips、color1 到 color5。',
          '写入另兼容 GitHub 提示语法（> [!NOTE|TIP|IMPORTANT|WARNING|CAUTION]）与 :::note / :::info / :::color1–:::color5。',
          '可以放在引用块里；提示块内部不能再放引用块或提示块。',
          '提示块内部不能放块级卡片（水平线、代码块、文本图等）。',
        ],
      },
      {
        id: 'details',
        name: '<details>',
        title: '折叠块',
        placement: '仅文档最外层',
        purpose: '把较长的内容收起，点击标题后展开。',
        example: `<details>
<summary>查看完整日志</summary>

第一行日志
第二行日志
第三行日志

</details>`,
        notes: [
          '<summary> 是折叠块标题，不能脱离 <details> 单独使用。',
          '<summary> 只接受文本、文本样式与换行，不接受链接、行内代码或卡片。',
        ],
      },
      {
        id: 'columns',
        name: '<columns>',
        title: '分栏',
        placement: '仅文档最外层',
        purpose: '把内容并排成多列，例如优缺点对比。',
        example: `<columns>
<column>

**优点**

+ 上手快
+ 文档全

</column>
<column>

**缺点**

+ 定制少
+ 生态新

</column>
</columns>`,
        notes: ['只支持 2、3、4 列。', '无需指定列宽。'],
      },
      {
        id: 'table',
        name: '<table>',
        title: '表格',
        placement: '仅文档最外层',
        purpose: '表达带列宽、标题行列、全宽自适应、行高、合并单元格或单元格背景色的表格。简单表格可以直接写管道表格。',
        example: `<table rowHead="true" fullWidth="true">
<colgroup>
<col width="187" />
<col width="187" />
</colgroup>
<tr height="48">
<td colspan="2" backgroundColor="#f5f5f5">合并单元格</td>
</tr>
<tr>
<td>a</td>
<td>b</td>
</tr>
</table>`,
        notes: [
          'rowHead="true" / colHead="true" 启用首行 / 首列标题（默认配色）；fitWidth="true" 按列宽比例自适应容器；fullWidth="true" 开启全宽展示；tr height="48" 保存显式行高（px 正整数）。开关省略或 false 表示关闭。',
          '<colgroup> 可选，用于表达列宽。',
          '单元格背景色用 td 的 backgroundColor 属性，不使用 bgcolor 或 style="background-color:…"；可与 colspan、rowspan 合用。',
          '兼容裸文本单元格的 **粗体** 写法（如 <td>**标题**</td> 会归一化为 <td><p><strong>标题</strong></p></td>）；以 <p> 等显式标签开头时保留字面星号。',
          'td 内可以放块级内容，但不能再放表格、分栏、折叠块。',
        ],
      },
    ],
  },
  {
    id: 'inline-cards',
    title: '行内卡片',
    intro: '可以嵌在一句话中间的卡片，全部是自闭合标签。',
    entries: [
      {
        id: 'label-card',
        name: '<label-card/>',
        title: '标签',
        placement: '行内',
        purpose: '在文字中插入一个彩色状态标签。',
        example: '本次发布<label-card label="新增" colorIndex="1"/>标签。',
        notes: ['colorIndex 是 0 到 5 的色板索引，对应颜色见「颜色映射」。'],
      },
      {
        id: 'date-card',
        name: '<date-card/>',
        title: '日期',
        placement: '行内',
        purpose: '在文字中插入一个日期。',
        example: '评测集将在<date-card date="2026-11-10"/>当天发布。',
        notes: ['date 必须是合法的公历日期，格式 YYYY-MM-DD。', '只表达日期，不表达时间点或提醒。'],
      },
      {
        id: 'mention-card',
        name: '<mention-card/>',
        title: '提及成员',
        placement: '行内',
        purpose: '在文字中 @ 一位成员。',
        example: '<mention-card name="张三" login="zhangsan" userId="10001"/>',
        notes: ['三个字段分别是显示名、登录名和人员 ID；userId 必须是正整数。'],
      },
      {
        id: 'math-card',
        name: '<math-card/>',
        title: '数学公式',
        placement: '行内',
        purpose: '在文字中嵌入一个公式。',
        example: String.raw`公式<math-card code="\sum_{i=0}^n i^2"/>嵌入在句子中。`,
        notes: [
          'code 是单行 LaTeX 源码（不能含未转义的 % 行尾注释或空公式）。',
          '写入也兼容标准 Markdown 行内公式 $...$ 与块级公式 $$...$$（块级会归一化为居中段落）。',
        ],
      },
      {
        id: 'link-title-card',
        name: '<link-title-card/>',
        title: '外部链接（标题形态）',
        placement: '行内',
        purpose: '以带标题的行内卡片引用一个外部网页。',
        example: '<link-title-card src="https://example.com/release" title="发布说明"/>',
        notes: ['src 只接受 HTTP(S) 地址；title 可选。', '块级形态见 <link-card/>。'],
      },
      {
        id: 'page-title-card',
        name: '<page-title-card/>',
        title: '语雀页面（标题形态）',
        placement: '行内',
        purpose: '在文字中引用另一篇语雀文档。',
        example:
          '请阅读<page-title-card src="https://www.yuque.com/team/repo/doc-a" title="操作指南"/>后继续。',
        notes: ['只表达页面引用和显示形态，不包含被引用文档的正文。'],
      },
      {
        id: 'attachment-title-card',
        name: '<attachment-title-card/>',
        title: '附件（标题形态）',
        placement: '行内',
        purpose: '在文字中引用一个附件。',
        example:
          '详见<attachment-title-card src="https://example.com/report.pdf" name="report.pdf" size="3564106" ext="pdf"/>。',
        notes: [
          'src 支持 HTTPS 地址或文档相对路径（如 ./assets/a.pdf、../assets/a.pdf）；size 单位是字节。',
          '卡片与内嵌形态见 <attachment-card/>。',
        ],
      },
    ],
  },
  {
    id: 'block-cards',
    title: '块级卡片',
    intro:
      '独占一个块的卡片。可以放在文档最外层、表格单元格、分栏内部和折叠块正文，不能放在引用块或提示块里。',
    entries: [
      {
        id: 'img',
        name: '<img />',
        title: '指定宽高的图片',
        purpose: '需要指定显示宽度或高度，或在 HTML 内容区内插入图片时使用。',
        example:
          '<img src="https://example.com/login.png" alt="登录页" title="新版登录页" width="320" height="180" />',
        notes: [
          '只保留 src、alt、可选的 title 以及可选的 width / height（正整数 px，小数截断）。',
          'width 与 height 可各自独立省略，省略 height 时沿用自然比例。',
          '不需要指定宽高时直接用 Markdown 图片语法。',
        ],
      },
      {
        id: 'image-gallery-card',
        name: '<image-gallery-card>',
        title: '图册',
        purpose: '把多张图片组织成一个图册。',
        example: `<image-gallery-card showType="carousel">
<image-gallery-item src="https://example.com/a.jpg" title="开幕"/>
<image-gallery-item src="https://example.com/b.jpg" title="分享"/>
<image-gallery-item src="https://example.com/c.jpg" title="合影"/>
</image-gallery-card>`,
        notes: [
          '子图片使用自闭合的 <image-gallery-item/>，可带 title 和跳转链接 link。',
          'showType 表示展示形态，公开样例中出现过 carousel 和 imageFlow。',
          '只保留图片资源、标题、跳转链接、原始尺寸和展示形态。',
        ],
      },
      {
        id: 'codeblock',
        name: '```lang',
        title: '代码块',
        purpose: '展示一段代码。',
        example: '```js\nconsole.log("hello")\n```',
        notes: ['只保留语言和代码内容。'],
      },
      {
        id: 'text-diagram',
        name: '```mermaid',
        title: '文本图',
        purpose: '用文本描述并渲染一张图。',
        example: '```mermaid\ngraph TD\n  A[开始] --> B[收集需求]\n  B --> C[评审]\n  C --> D[结束]\n```',
        notes: [
          '支持的语言：mermaid、plantuml、flowchart、graphviz。',
          'puml 可以作为输入别名，规范输出为 plantuml。',
        ],
      },
      {
        id: 'link-card',
        name: '<link-card/>',
        title: '外部链接（卡片形态）',
        placement: '独立成块',
        purpose: '以块级卡片引用一个外部网页。',
        example: '<link-card src="https://example.com/release" title="发布说明"/>',
        notes: ['src 只接受 HTTP(S) 地址；title 可选。'],
      },
      {
        id: 'page-card',
        name: '<page-card/>',
        title: '语雀页面（卡片 / 内嵌）',
        purpose: '以卡片或内嵌形态引用另一篇语雀文档。',
        example:
          '<page-card src="https://www.yuque.com/team/repo/doc-a" mode="card" title="操作指南"/>',
        notes: ['mode 取值：card、embed。', '即使是 embed，标签里也不包含被嵌入文档的正文。'],
      },
      {
        id: 'attachment-card',
        name: '<attachment-card/>',
        title: '附件（卡片 / 内嵌）',
        placement: '独立成块',
        purpose: '以卡片或内嵌预览形态展示一个附件。',
        example:
          '<attachment-card src="https://example.com/report.pdf" name="report.pdf" size="3564106" ext="pdf" mode="card"/>',
        notes: [
          'mode 取值：card、embed；size 的单位是字节。',
          'src 支持 HTTPS 地址或文档相对路径（如 ./assets/a.pdf、assets/a.pdf、../assets/a.pdf），相对路径禁止协议、前导 /、反斜杠、查询/片段及目录引用，文件访问由宿主负责。',
        ],
      },
      {
        id: 'video-card',
        name: '<video-card/>',
        title: '视频',
        placement: '独立成块',
        purpose: '引用一个已上传的本地视频。',
        example: '<video-card src="video://vid_123" name="产品演示.mp4" size="6912952"/>',
        notes: ['src 是 video:// 形式的资源定位符，指向已上传的视频。', '只保留资源定位、文件名和字节大小。'],
      },
      {
        id: 'audio-card',
        name: '<audio-card/>',
        title: '音频',
        placement: '独立成块',
        purpose: '引用一个本地音频。',
        example: '<audio-card src="audio_inputs/2026/sample.wav" name="sample-audio.wav" size="441233"/>',
        notes: ['只保留音频定位、文件名和字节数。'],
      },
      {
        id: 'calendar-card',
        name: '<calendar-card>',
        title: '日历',
        purpose: '展示某个月的日历和其中的日程。',
        example: `<calendar-card currentDate="2026-11" colorIndex="0">
<calendar-event start="2026-11-10" end="2026-11-10" title="评测集评审"/>
</calendar-card>`,
        notes: [
          'currentDate 格式为 YYYY-MM。',
          '日程必须是直接子级、自闭合的 <calendar-event/>：start 必填；end 可选且不得早于 start，省略时等于 start。',
          '<calendar-event/> 的可选字段：title、desc（均为单行文本）、id、colorIndex（0 到 5，默认 0）。',
          '不使用 date 属性，也不把标题写在标签正文里。',
        ],
      },
      {
        id: 'check-in-card',
        name: '<check-in-card/>',
        title: '打卡',
        placement: '独立成块',
        purpose: '让读者点击确认已读。',
        example: '<check-in-card title="阅读后请点击打卡" buttonText="我已读"/>',
        notes: ['当前只支持无截止时间的形态，可编辑的只有标题和按钮文案。'],
      },
      {
        id: 'vote-card',
        name: '<vote-card>',
        title: '投票',
        placement: '独立成块',
        purpose: '发起一个单选投票。',
        example: `<vote-card voteId="..." type="single" title="..." deadline="...">
<vote-option id="..." value="..."/>
<vote-option id="..." value="..."/>
</vote-card>`,
        notes: [
          '当前只支持单选（type="single"）。',
          '选项是直接子级的 <vote-option/>。',
          '改写时保留 voteId 和各选项的 id，以及标题、截止时间和选项顺序。',
        ],
      },
    ],
  },
  {
    id: 'references',
    title: '资源引用与只读内容',
    intro:
      '这些标签只是一个「指针」：它告诉你这里有什么，但内容本身不在标签里。改写文档时原样保留它们，不要尝试通过改标签来改内容。',
    entries: [
      {
        id: 'board-card',
        name: '<board-card/>',
        title: '画板引用与单文件保存',
        purpose: '引用已有画板，或在标签内直接保存文本 DSL / 完整 JSON 内容。',
        example: `<board-card src="board://resource-id"/>

<board-card src="board://plan" format="text" language="mindmap">
\`\`\`mindmap
- 产品规划
    - 用户研究
    - 路线图
\`\`\`
</board-card>`,
        notes: [
          'src 必须是 board://<resource-id> 形式；默认读取文档输出自闭合纯引用标签，改写时原样保留即可维持原画板。',
          '也可在成对标签内嵌 format="text"（flowchart / mindmap / architecturediagram）或 format="json" version="1"（顶层含 card 与 value）直接创建或保存画板。',
          '通过 MCP 单独读写已有画板的文本写法见「画板文本语法」。',
        ],
      },
      {
        id: 'data-table-card',
        name: '<data-table-card/>',
        title: '数据表引用',
        placement: '仅文档最外层',
        purpose: '引用一个已有的数据表。',
        example: '<data-table-card src="data-table://sheet-id"/>',
        notes: ['标签不包含字段、记录或视图；不能通过它读取、编辑或创建表内数据。'],
      },
      {
        id: 'locked-text-card',
        name: '<locked-text-card/>',
        title: '加密文本',
        placement: '独立成块',
        purpose: '标记这里有一段加密文本。',
        example: '<locked-text-card/>',
        notes: ['只读标记：不包含密文、明文或密码，不能通过它创建、解密或修改加密内容。'],
      },
      {
        id: 'unknown',
        name: '<unknown-*/>',
        title: '只读占位符',
        purpose: '表示当前语法还不支持的内容，保证读到的文档不缺块。',
        example: `<unknown-card cardName="..."/>
<unknown-card cardName="..." src="..."/>
<unknown-block nodeName="..."/>
<unknown-inline nodeName="..."/>`,
        notes: ['仅供只读展示，不能用来创建或编辑其中的内容。'],
      },
    ],
  },
]

export const boardDsl: Entry[] = [
  {
    id: 'dsl-flowchart',
    name: 'flowchart',
    title: '流程图',
    purpose: '类 Mermaid 的流程图文本。',
    example: 'A([开始]) --> B[步骤]\nB -->|条件成立| C{判断}',
    notes: ['开头的 graph TD 可以省略。', '支持普通步骤、开始 / 结束样式节点、判断节点和有向边；边标签可选。'],
  },
  {
    id: 'dsl-mindmap',
    name: 'mindmap',
    title: '思维导图',
    purpose: '用缩进列表表达一棵树。',
    example: '- 产品规划\n    - 用户研究\n        - 用户访谈',
    notes: [
      '输入可用 2 个或 4 个空格表示一层缩进，同一份内容里保持一致。',
      '规范输出使用 - 和 4 个空格缩进；输入也接受 +、* 列表符。',
    ],
  },
  {
    id: 'dsl-architecture',
    name: 'architecturediagram',
    title: '架构图',
    purpose: '用三层列表表达层、分组和节点。',
    example: '+ 应用层\n    - 用户域\n        * 登录服务',
    notes: ['三层列表依次是层（+ ）、分组（4 空格加 - ）和节点（8 空格加 * ）。'],
  },
]

export const nesting = [
  '表格、分栏、折叠块和数据表引用只能放在文档最外层。',
  '<summary> 只接受文本、文本样式与换行。',
  '引用块里可以放提示块；但引用块里的引用块、提示块里的引用块或提示块都不支持。',
  '块级卡片（含水平线、代码块、文本图）可以放在文档最外层、单元格、分栏内部、折叠块正文，不能放在引用块或提示块里。',
  '管道表格必须从文档最外层的行首开始，分隔行不能缩进到代码块的位置。',
]

export const labelColors = [
  { index: 0, name: '红／粉', bg: '#F8CED3', fg: '#70000D' },
  { index: 1, name: '黄', bg: '#F6E1AC', fg: '#664900' },
  { index: 2, name: '绿', bg: '#DBF1B7', fg: '#2A4200' },
  { index: 3, name: '灰', bg: '#EFF0F0', fg: '#262626' },
  { index: 4, name: '蓝', bg: '#C0DDFC', fg: '#00346B' },
  { index: 5, name: '靛蓝', bg: '#C0CAFC', fg: '#101E60' },
]

export const toc = [
  { id: 'overview', title: '概览' },
  { id: 'basics', title: '基础 Markdown' },
  ...groups.map((g) => ({ id: g.id, title: g.title })),
  { id: 'board-dsl', title: '画板文本语法' },
  { id: 'nesting', title: '嵌套限制' },
  { id: 'colors', title: '颜色映射' },
]
