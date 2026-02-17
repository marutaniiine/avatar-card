// AvatarPanel.tsx — Left side controls for avatar customization
import type { AvatarConfig } from '../App'
import {
  SKIN_TONES, FACE_SHAPES, HAIR_STYLES, HAIR_COLORS,
  EYE_STYLES, EYEBROW_STYLES, MOUTH_STYLES,
  ACCESSORIES, TOPS, EXPRESSIONS,
} from '../data/parts'
import styles from './Panel.module.css'

interface Props {
  config: AvatarConfig
  onChange: (patch: Partial<AvatarConfig>) => void
}

export default function AvatarPanel({ config, onChange }: Props) {
  return (
    <div className={styles.panel}>

      {/* Expression presets */}
      <section className={styles.section}>
        <h3 className={styles.label}>表情プリセット</h3>
        <div className={styles.grid4}>
          {EXPRESSIONS.map(e => (
            <button
              key={e.id}
              className={`${styles.chip} ${config.eyeStyle === e.eyes && config.mouthStyle === e.mouth && config.eyebrowStyle === e.eyebrow ? styles.selected : ''}`}
              onClick={() => onChange({ eyeStyle: e.eyes, mouthStyle: e.mouth, eyebrowStyle: e.eyebrow })}
              title={e.label}
            >
              {e.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </section>

      {/* Skin tone */}
      <section className={styles.section}>
        <h3 className={styles.label}>肌の色</h3>
        <div className={styles.colorRow}>
          {SKIN_TONES.map(s => (
            <button
              key={s.id}
              className={`${styles.colorDot} ${config.skinColor === s.color ? styles.selected : ''}`}
              style={{ background: s.color }}
              title={s.label}
              onClick={() => onChange({ skinColor: s.color })}
            />
          ))}
        </div>
      </section>

      {/* Face shape */}
      <section className={styles.section}>
        <h3 className={styles.label}>顔型</h3>
        <div className={styles.grid5}>
          {FACE_SHAPES.map(f => (
            <button
              key={f.id}
              className={`${styles.chip} ${config.faceShape.id === f.id ? styles.selected : ''}`}
              onClick={() => onChange({ faceShape: f })}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Hair style */}
      <section className={styles.section}>
        <h3 className={styles.label}>髪型</h3>
        <div className={styles.grid4}>
          {HAIR_STYLES.map(h => (
            <button
              key={h.id}
              className={`${styles.chip} ${config.hairStyle.id === h.id ? styles.selected : ''}`}
              onClick={() => onChange({ hairStyle: h })}
            >
              {h.label}
            </button>
          ))}
        </div>
      </section>

      {/* Hair color */}
      <section className={styles.section}>
        <h3 className={styles.label}>髪色</h3>
        <div className={styles.colorRow} style={{ flexWrap: 'wrap' }}>
          {HAIR_COLORS.map(h => (
            <button
              key={h.id}
              className={`${styles.colorDot} ${config.hairColor.id === h.id ? styles.selected : ''}`}
              style={{ background: h.color }}
              title={h.label}
              onClick={() => onChange({ hairColor: h })}
            />
          ))}
        </div>
      </section>

      {/* Eyes */}
      <section className={styles.section}>
        <h3 className={styles.label}>目</h3>
        <div className={styles.grid3}>
          {EYE_STYLES.map(e => (
            <button
              key={e.id}
              className={`${styles.chip} ${config.eyeStyle === e.id ? styles.selected : ''}`}
              onClick={() => onChange({ eyeStyle: e.id })}
            >
              {e.label}
            </button>
          ))}
        </div>
      </section>

      {/* Eyebrows */}
      <section className={styles.section}>
        <h3 className={styles.label}>眉</h3>
        <div className={styles.grid5}>
          {EYEBROW_STYLES.map(e => (
            <button
              key={e.id}
              className={`${styles.chip} ${config.eyebrowStyle === e.id ? styles.selected : ''}`}
              onClick={() => onChange({ eyebrowStyle: e.id })}
            >
              {e.label}
            </button>
          ))}
        </div>
      </section>

      {/* Mouth */}
      <section className={styles.section}>
        <h3 className={styles.label}>口</h3>
        <div className={styles.grid3}>
          {MOUTH_STYLES.map(m => (
            <button
              key={m.id}
              className={`${styles.chip} ${config.mouthStyle === m.id ? styles.selected : ''}`}
              onClick={() => onChange({ mouthStyle: m.id })}
            >
              {m.label}
            </button>
          ))}
        </div>
      </section>

      {/* Blush */}
      <section className={styles.section}>
        <h3 className={styles.label}>チーク</h3>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={config.showBlush}
            onChange={e => onChange({ showBlush: e.target.checked })}
          />
          <span className={styles.toggleSlider}/>
          <span className={styles.toggleLabel}>{config.showBlush ? 'ON' : 'OFF'}</span>
        </label>
      </section>

      {/* Accessory */}
      <section className={styles.section}>
        <h3 className={styles.label}>アクセサリー</h3>
        <div className={styles.grid4}>
          {ACCESSORIES.map(a => (
            <button
              key={a.id}
              className={`${styles.chip} ${config.accessory === a.id ? styles.selected : ''}`}
              onClick={() => onChange({ accessory: a.id })}
            >
              {a.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tops */}
      <section className={styles.section}>
        <h3 className={styles.label}>服装</h3>
        <div className={styles.grid4}>
          {TOPS.map(t => (
            <button
              key={t.id}
              className={`${styles.chip} ${config.top.id === t.id ? styles.selected : ''}`}
              onClick={() => onChange({ top: t })}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

    </div>
  )
}
