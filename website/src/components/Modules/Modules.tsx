import styles from './Modules.module.css'

const modules = [
  {
    icon: '🔌',
    title: 'MCP Server',
    desc: '能力层。为 AI 助手提供标准化的语雀 API 工具，覆盖文档、知识库、小记、画板，任何 MCP 兼容客户端都能使用。',
    meta: 'npm: yuque-mcp',
  },
  {
    icon: '📐',
    title: 'YMD 语法',
    desc: '格式层。语雀为 AI 设计的富文本标记：Markdown 打底，用少量标签表达提示块、分栏、卡片等语雀组件，读写都无损。',
    meta: '在线语法参考',
    href: `${import.meta.env.BASE_URL}ymd/`,
  },
  {
    icon: '⚡',
    title: 'Skills',
    desc: '资产层。将多个工具编排成完整工作流，覆盖搜索、写作、归档等高频场景。标准 SKILL.md 格式，跨客户端通用。',
    meta: '8 个场景化工作流 · 标准 SKILL.md',
  },
]

function Modules() {
  return (
    <section className={styles.section} id="architecture">
      <p className={styles.sectionLabel}>Architecture</p>
      <h2 className={styles.sectionTitle}>工具、格式、工作流</h2>
      <p className={styles.sectionDesc}>
        MCP Server 让 AI 能读写语雀，YMD 让它写出语雀原生的富文本，Skills 把这些能力编排成日常场景。
      </p>
      <div className={styles.grid}>
        {modules.map((m) => (
          <div key={m.title} className={styles.card}>
            <span className={styles.cardIcon}>{m.icon}</span>
            <h3 className={styles.cardTitle}>{m.title}</h3>
            <p className={styles.cardDesc}>{m.desc}</p>
            {m.meta &&
              (m.href ? (
                <a href={m.href} className={styles.cardMeta}>
                  {m.meta} →
                </a>
              ) : (
                <span className={styles.cardMeta}>{m.meta}</span>
              ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Modules
