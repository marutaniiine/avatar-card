// CardPanel.tsx — Controls for card text, template, background
import type { CardConfig } from '../App'
import { CARD_TEMPLATES, BG_STYLES } from '../data/parts'
import styles from './Panel.module.css'

interface Props {
  config: CardConfig
  onChange: (patch: Partial<CardConfig>) => void
}

export default function CardPanel({ config, onChange }: Props) {
  return (
    <div className={styles.panel}>

      {/* Name */}
      <section className={styles.section}>
        <h3 className={styles.label}>名前</h3>
        <input
          className={styles.input}
          type="text"
          value={config.name}
          maxLength={20}
          placeholder="あなたの名前"
          onChange={e => onChange({ name: e.target.value })}
        />
      </section>

      {/* Title */}
      <section className={styles.section}>
        <h3 className={styles.label}>肩書き / 職業</h3>
        <input
          className={styles.input}
          type="text"
          value={config.title}
          maxLength={30}
          placeholder="フリーランスエンジニア など"
          onChange={e => onChange({ title: e.target.value })}
        />
      </section>

      {/* Tags */}
      <section className={styles.section}>
        <h3 className={styles.label}>タグ（カンマ区切り）</h3>
        <input
          className={styles.input}
          type="text"
          value={config.tags}
          maxLength={60}
          placeholder="TypeScript, React, 猫好き"
          onChange={e => onChange({ tags: e.target.value })}
        />
      </section>

      {/* Comment */}
      <section className={styles.section}>
        <h3 className={styles.label}>ひとこと</h3>
        <textarea
          className={styles.textarea}
          value={config.comment}
          maxLength={80}
          placeholder="好きな言葉・自己紹介など"
          onChange={e => onChange({ comment: e.target.value })}
        />
      </section>

      {/* SNS/Links */}
      <section className={styles.section}>
        <h3 className={styles.label}>SNS / リンク（1行1件）</h3>
        <textarea
          className={styles.textarea}
          value={config.links}
          maxLength={120}
          placeholder={`@yourhandle\ngithub.com/you`}
          onChange={e => onChange({ links: e.target.value })}
        />
      </section>

      {/* Card template */}
      <section className={styles.section}>
        <h3 className={styles.label}>カードスタイル</h3>
        <div className={styles.grid2}>
          {CARD_TEMPLATES.map(t => (
            <button
              key={t.id}
              className={`${styles.templateBtn} ${config.template === t.id ? styles.selected : ''}`}
              onClick={() => onChange({ template: t.id })}
            >
              <span className={styles.templateName}>{t.label}</span>
              <span className={styles.templateDesc}>{t.desc}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Background */}
      <section className={styles.section}>
        <h3 className={styles.label}>背景</h3>
        <div className={styles.bgGrid}>
          {BG_STYLES.map(b => (
            <button
              key={b.id}
              className={`${styles.bgChip} ${config.bg.id === b.id ? styles.selected : ''}`}
              style={{
                background: b.from === b.to ? b.from : `linear-gradient(135deg, ${b.from}, ${b.to})`,
              }}
              title={b.label}
              onClick={() => onChange({ bg: b })}
            />
          ))}
        </div>
      </section>

    </div>
  )
}
