import { useState } from 'react'
import styles from './McpQuickStart.module.css'
import CodeBlock from '../CodeBlock/CodeBlock'

// Clients supported by `npx yuque-mcp install --client=<id>`; Claude Code registers the server itself.
const clients = [
  { id: 'cursor', label: 'Cursor' },
  { id: 'vscode', label: 'VS Code' },
  { id: 'claude-desktop', label: 'Claude Desktop' },
  { id: 'claude-code', label: 'Claude Code' },
  { id: 'windsurf', label: 'Windsurf' },
  { id: 'cline', label: 'Cline' },
  { id: 'trae', label: 'Trae' },
  { id: 'qoder', label: 'Qoder' },
  { id: 'opencode', label: 'OpenCode' },
]

function McpQuickStart() {
  const [activeId, setActiveId] = useState('cursor')
  const active = clients.find((c) => c.id === activeId)!

  return (
    <section className={styles.section} id="quick-start">
      <p className={styles.sectionLabel}>Quick Start</p>
      <div className={styles.titleRow}>
        <h2 className={styles.sectionTitle}>🚀 快速开始</h2>
        <a
          className={styles.externalLink}
          href="https://github.com/yuque/yuque-mcp-server#quick-start"
          target="_blank"
          rel="noopener noreferrer"
        >
          MCP Server 文档 →
        </a>
      </div>
      <p className={styles.sectionDesc}>
        选择你的 AI 客户端，一条命令接入语雀 MCP Server，重启客户端即可使用。
      </p>

      <div className={styles.prerequisites}>
        <span className={styles.prereqTitle}>前置条件:</span>
        <div className={styles.prereqList}>
          <span className={styles.prereqItem}>
            <span className={styles.prereqIcon}>✓</span>
            <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer" className={styles.link}>
              Node.js 20+
            </a>
          </span>
          <span className={styles.prereqItem}>
            <span className={styles.prereqIcon}>✓</span>
            <a
              href="https://www.yuque.com/settings/tokens"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              语雀 API Token
            </a>
          </span>
        </div>
      </div>

      <div className={styles.tabWrapper}>
        <div className={styles.tabContainer}>
          {clients.map((c) => (
            <button
              key={c.id}
              className={`${styles.tabBtn} ${activeId === c.id ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveId(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.installOptions}>
        <div className={styles.installOption}>
          <div className={styles.optionHeader}>
            <span className={`${styles.optionBadge} ${styles.optionBadgeRecommended}`}>1</span>
            <h3 className={styles.optionTitle}>接入 MCP Server</h3>
          </div>
          {active.id === 'claude-code' ? (
            <>
              <p className={styles.optionDesc}>使用 Claude Code 自带的 MCP 命令注册语雀 MCP Server。</p>
              <CodeBlock>
                claude mcp add yuque -- npx -y yuque-mcp --token=<span className={styles.codeHighlight}>YOUR_TOKEN</span>
              </CodeBlock>
            </>
          ) : (
            <>
              <p className={styles.optionDesc}>
                自动找到 {active.label} 的配置文件并写入 <code className={styles.codeHighlight}>yuque</code>{' '}
                条目，不影响已有的其他 MCP server。
              </p>
              <CodeBlock>
                npx yuque-mcp install --client={active.id} --token=
                <span className={styles.codeHighlight}>YOUR_TOKEN</span>
              </CodeBlock>
            </>
          )}
        </div>

        <div className={styles.optionDivider} />

        <div className={styles.installOption}>
          <div className={styles.optionHeader}>
            <span className={`${styles.optionBadge} ${styles.optionBadgeAlt}`}>2</span>
            <h3 className={styles.optionTitle}>安装 Skills（可选）</h3>
          </div>
          <p className={styles.optionDesc}>
            Skills 是标准 SKILL.md 格式，把{' '}
            <a
              href="https://github.com/yuque/yuque-ecosystem/tree/main/skills"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              skills/
            </a>{' '}
            复制到客户端的 skills 目录即可。以 Claude Code 为例：
          </p>
          <CodeBlock>
            git clone https://github.com/yuque/yuque-ecosystem.git{'\n'}
            mkdir -p ~/.claude/skills && cp -r yuque-ecosystem/skills/* ~/.claude/skills/
          </CodeBlock>
        </div>
      </div>
    </section>
  )
}

export default McpQuickStart
