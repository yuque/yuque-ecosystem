import Nav from '../../components/Nav/Nav'
import Footer from '../../components/Footer/Footer'
import CodeBlock from '../../components/CodeBlock/CodeBlock'
import styles from './YmdSyntax.module.css'
import {
  SYNTAX_VERSION,
  SOURCE_URL,
  HARBOR_URL,
  principles,
  basics,
  groups,
  boardDsl,
  nesting,
  labelColors,
  toc,
  type Entry,
} from './data'

const home = import.meta.env.BASE_URL

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className={styles.entry} id={entry.id}>
      <header className={styles.entryHeader}>
        <code className={styles.entryName}>{entry.name}</code>
        <h3 className={styles.entryTitle}>{entry.title}</h3>
        {entry.placement && <span className={styles.badge}>{entry.placement}</span>}
      </header>
      <p className={styles.entryPurpose}>{entry.purpose}</p>
      <CodeBlock>{entry.example}</CodeBlock>
      <ul className={styles.notes}>
        {entry.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </article>
  )
}

function YmdSyntax() {
  return (
    <>
      <Nav page="ymd" />

      <main className={styles.page} id="top">
        <header className={styles.hero}>
          <p className={styles.label}>YMD Syntax</p>
          <h1 className={styles.title}>Yuque Markdown 语法参考</h1>
          <p className={styles.desc}>
            {'YMD（Yuque Markdown）是 AI 读写语雀文档时使用的格式：以标准 Markdown 为基底，' +
              '只在 Markdown 表达不了的地方加入一小组受控标签，让提示块、分栏、表格和卡片在读写往返中不丢失。'}
          </p>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              语法版本 <code>{SYNTAX_VERSION}</code>
            </span>
            <a className={styles.metaLink} href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
              原始参考文档 →
            </a>
            <a className={styles.metaLink} href={HARBOR_URL} target="_blank" rel="noopener noreferrer">
              格式评测 →
            </a>
          </div>
        </header>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <nav aria-label="本页目录">
              <p className={styles.tocTitle}>本页目录</p>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className={styles.tocLink}>
                  {t.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className={styles.content}>
            <section className={styles.section} id="overview">
              <h2 className={styles.sectionTitle}>概览</h2>
              <p className={styles.sectionIntro}>
                通过 <a href={`${home}#tools`}>yuque-mcp</a>{' '}
                {'读取文档时，默认拿到的正文就是 YMD；写回时也用同一套语法。写 YMD 只需要记住三条规则：'}
              </p>
              <div className={styles.principles}>
                {principles.map((p, i) => (
                  <div key={p.title} className={styles.principle}>
                    <span className={styles.principleIndex}>{i + 1}</span>
                    <h3 className={styles.principleTitle}>{p.title}</h3>
                    <p className={styles.principleDesc}>{p.desc}</p>
                  </div>
                ))}
              </div>
              <CodeBlock>{`## 本周进展

<callout kind="warning">
注意：发布会前请冻结代码。
</callout>

本次发布<label-card label="新增" colorIndex="1"/>了导出功能，详见 [发布说明](https://example.com/release)。`}</CodeBlock>
            </section>

            <section className={styles.section} id="basics">
              <h2 className={styles.sectionTitle}>基础 Markdown</h2>
              <p className={styles.sectionIntro}>
                {'下面这些内容直接使用标准 Markdown。「HTML 内容区」指表格单元格等用 HTML 标签书写的区域，' +
                  '其中需要改用对应的 HTML 写法。'}
              </p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>内容</th>
                      <th>写法</th>
                      <th>注意事项</th>
                    </tr>
                  </thead>
                  <tbody>
                    {basics.map((r) => (
                      <tr key={r.name}>
                        <td className={styles.cellName}>{r.name}</td>
                        <td>
                          <code className={styles.inlineCode}>{r.syntax}</code>
                        </td>
                        <td className={styles.cellNote}>{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {groups.map((g) => (
              <section key={g.id} className={styles.section} id={g.id}>
                <h2 className={styles.sectionTitle}>{g.title}</h2>
                <p className={styles.sectionIntro}>{g.intro}</p>
                <div className={styles.entries}>
                  {g.entries.map((e) => (
                    <EntryCard key={e.id} entry={e} />
                  ))}
                </div>
              </section>
            ))}

            <section className={styles.section} id="board-dsl">
              <h2 className={styles.sectionTitle}>画板文本语法</h2>
              <p className={styles.sectionIntro}>
                读取文档时画板默认输出为 <code>&lt;board-card src="board://resource-id"/&gt;</code> 引用，可通过{' '}
                <a href={`${home}#tools`}>yuque_create_resource / yuque_update_resource</a>{' '}
                读写画板内容，也支持用 <code>&lt;board-card format="text" ...&gt;</code> 直接在正文中内嵌下列三种文本写法。
              </p>
              <div className={styles.entries}>
                {boardDsl.map((e) => (
                  <EntryCard key={e.id} entry={e} />
                ))}
              </div>
            </section>

            <section className={styles.section} id="nesting">
              <h2 className={styles.sectionTitle}>嵌套限制</h2>
              <p className={styles.sectionIntro}>
                不是所有标签都能互相嵌套。下面没有允许的组合不要使用。
              </p>
              <ul className={styles.ruleList}>
                {nesting.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>

            <section className={styles.section} id="colors">
              <h2 className={styles.sectionTitle}>颜色映射</h2>
              <p className={styles.sectionIntro}>
                <code>&lt;label-card/&gt;</code> 的 <code>colorIndex</code>{' '}
                对应下面的色板（浅色主题）。每个组件的 <code>colorIndex</code>{' '}
                含义相互独立：这张表不适用于日历，日历的蓝色主题是 <code>colorIndex="0"</code>。
              </p>
              <div className={styles.swatches}>
                {labelColors.map((c) => (
                  <div key={c.index} className={styles.swatch}>
                    <span className={styles.swatchChip} style={{ background: c.bg, color: c.fg }}>
                      标签
                    </span>
                    <code className={styles.swatchIndex}>colorIndex="{c.index}"</code>
                    <span className={styles.swatchName}>{c.name}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default YmdSyntax
