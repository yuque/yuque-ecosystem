import styles from './Skills.module.css'

const skills = [
  {
    icon: '💡',
    title: '小记收件箱',
    desc: '随手记进语雀小记，定期把相关的几条合并成文档，合并过的小记自动归档。',
    category: '📥 记录',
    link: 'https://github.com/yuque/yuque-ecosystem/tree/main/skills/notes-inbox',
  },
  {
    icon: '📖',
    title: '知识沉淀',
    desc: '把对话、会议、文章整理成决策记录、会议纪要、阅读笔记等文档，并放进知识库目录的合适位置。',
    category: '🧠 沉淀',
    link: 'https://github.com/yuque/yuque-ecosystem/tree/main/skills/knowledge-capture',
  },
  {
    icon: '🔍',
    title: '智能搜索',
    desc: '用自然语言问自己的知识库，或总结文档和知识库，每个结论都附上来源。',
    category: '📤 查找',
    link: 'https://github.com/yuque/yuque-ecosystem/tree/main/skills/smart-search',
  },
  {
    icon: '🕒',
    title: '变更摘要',
    desc: '基于版本历史和差异，总结一段时间内知识库实际改了什么，区分实质修改和小修改。',
    category: '🔁 回顾',
    link: 'https://github.com/yuque/yuque-ecosystem/tree/main/skills/changes-digest',
  },
  {
    icon: '🩺',
    title: '知识库体检',
    desc: '找出过期文档、未进目录的文档和该互相链接的文档，确认后帮你整理目录、补链接。',
    category: '🔄 维护',
    link: 'https://github.com/yuque/yuque-ecosystem/tree/main/skills/kb-health',
  },
  {
    icon: '✍️',
    title: 'YMD 语法',
    desc: '写语雀文档时用上提示块、分栏、复杂表格、标签和卡片，改已有文档时不破坏原有标签。',
    category: '✍️ 写作',
    link: 'https://github.com/yuque/yuque-ecosystem/tree/main/skills/ymd-syntax',
  },
]

function Skills() {
  return (
    <section className={styles.section} id="skills">
      <p className={styles.sectionLabel}>Skills</p>
      <div className={styles.titleRow}>
        <h2 className={styles.sectionTitle}>场景化 AI 工作流</h2>
        <a
          className={styles.externalLink}
          href="https://github.com/yuque/yuque-ecosystem/tree/main/skills"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub →
        </a>
      </div>
      <p className={styles.sectionDesc}>
        每个 Skill 都是一个精心编排的工作流，将多个工具组合成开箱即用的解决方案。
        <br />
        覆盖知识管理全生命周期：记录 → 沉淀 → 查找 → 回顾 → 维护。
      </p>

      <div className={styles.grid}>
        {skills.map((s) => (
          <div key={s.title} className={styles.card}>
            <span className={styles.cardIcon}>{s.icon}</span>
            <h3 className={styles.cardTitle}>{s.title}</h3>
            <p className={styles.cardDesc}>{s.desc}</p>
            <div className={styles.tags}>
              <span className={styles.tag}>{s.category}</span>
            </div>
            <a
              className={styles.cardLink}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              查看详情 →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
