// ExportPanel.tsx — Export as PNG / SVG / copy
import { useState } from 'react'
import type { AvatarConfig, CardConfig } from '../App'
import AvatarSvg from './AvatarSvg'
import styles from './Panel.module.css'

interface Props {
  avatar: AvatarConfig
  card: CardConfig
  cardRef: React.RefObject<HTMLDivElement | null>
}

const AVATAR_SIZES = [128, 256, 512]

export default function ExportPanel({ avatar, card }: Props) {
  const [avatarSize, setAvatarSize] = useState(256)
  const [exporting, setExporting] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  // Export avatar only as PNG (SVG rendered to canvas)
  const exportAvatarPng = async () => {
    if (exporting) return
    setExporting('avatar')
    try {
      const svgEl = document.querySelector('.avatar-export-source svg') as SVGSVGElement | null
      if (!svgEl) { setExporting(null); return }

      const serializer = new XMLSerializer()
      const rawSvg = serializer.serializeToString(svgEl)
      const blob = new Blob([rawSvg], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(blob)

      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = avatarSize
        canvas.height = avatarSize
        const ctx = canvas.getContext('2d')!
        // Draw circular clip background
        ctx.beginPath()
        ctx.arc(avatarSize/2, avatarSize/2, avatarSize/2, 0, Math.PI*2)
        ctx.fillStyle = card.bg.from
        ctx.fill()
        ctx.clip()
        ctx.drawImage(img, 0, 0, avatarSize, avatarSize)
        URL.revokeObjectURL(url)
        canvas.toBlob(b => {
          if (!b) { setExporting(null); return }
          const pngUrl = URL.createObjectURL(b)
          const a = document.createElement('a')
          a.href = pngUrl
          a.download = `${card.name || 'avatar'}_${avatarSize}px.png`
          a.click()
          URL.revokeObjectURL(pngUrl)
          setExporting(null)
        }, 'image/png')
      }
      img.onerror = () => { URL.revokeObjectURL(url); setExporting(null) }
      img.src = url
    } catch {
      setExporting(null)
    }
  }

  // Export avatar only as SVG
  const exportAvatarSvg = () => {
    const svgEl = document.querySelector('.avatar-export-source svg') as SVGSVGElement | null
    if (!svgEl) return
    const serializer = new XMLSerializer()
    const raw = serializer.serializeToString(svgEl)
    const blob = new Blob([raw], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${card.name || 'avatar'}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Copy SVG code
  const copySvg = async () => {
    const svgEl = document.querySelector('.avatar-export-source svg') as SVGSVGElement | null
    if (!svgEl) return
    const serializer = new XMLSerializer()
    const raw = serializer.serializeToString(svgEl)
    await navigator.clipboard.writeText(raw)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.panel}>

      {/* Hidden render source for export */}
      <div className="avatar-export-source" style={{ position: 'absolute', left: '-9999px', top: 0 }}>
        <AvatarSvg config={avatar} size={512}/>
      </div>

      <section className={styles.section}>
        <h3 className={styles.label}>アバターアイコン（SVG）</h3>
        <p className={styles.hint}>ベクター形式。拡大しても劣化しません。</p>
        <button className={styles.exportBtn} onClick={exportAvatarSvg}>
          ⬇ SVGをダウンロード
        </button>
        <button className={`${styles.exportBtn} ${styles.secondary}`} onClick={copySvg}>
          {copied ? '✅ コピーしました！' : '📋 SVGコードをコピー'}
        </button>
      </section>

      <section className={styles.section}>
        <h3 className={styles.label}>アバターアイコン（PNG）</h3>
        <p className={styles.hint}>ラスター形式。{avatarSize}×{avatarSize}px</p>
        <div className={styles.pngSizes}>
          {AVATAR_SIZES.map(s => (
            <button
              key={s}
              className={`${styles.sizeBtn} ${avatarSize === s ? styles.selected : ''}`}
              onClick={() => setAvatarSize(s)}
            >
              {s}px
            </button>
          ))}
        </div>
        <button
          className={`${styles.exportBtn} ${exporting === 'avatar' ? styles.loading : ''}`}
          onClick={exportAvatarPng}
          disabled={!!exporting}
        >
          {exporting === 'avatar' ? '⏳ 生成中...' : `⬇ PNG (${avatarSize}px) をダウンロード`}
        </button>
      </section>

      <section className={styles.section}>
        <h3 className={styles.label}>使い方ガイド</h3>
        <ul className={styles.guideList}>
          <li>📱 <strong>SNSアイコン</strong>: 128〜256pxで書き出し</li>
          <li>🖥 <strong>Slackプロフィール</strong>: 512pxを推奨</li>
          <li>🎨 <strong>SVGはそのままHTMLに貼り付け可能</strong></li>
          <li>📄 <strong>プロフカード画像</strong>: ブラウザで右クリック保存</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h3 className={styles.label}>設定サマリー</h3>
        <div className={styles.configSummary}>
          <div>表情: <strong>{{ smile: '笑顔', grin: '大笑い', neutral: 'ニュートラル', smirk: 'ニヤリ', open: '口開け', sad: '困り' }[avatar.mouthStyle] ?? avatar.mouthStyle}</strong></div>
          <div>髪型: <strong>{avatar.hairStyle.label}</strong></div>
          <div>服装: <strong>{avatar.top.label}</strong></div>
          <div>カードスタイル: <strong>{card.template}</strong></div>
          <div>背景: <strong>{card.bg.label}</strong></div>
        </div>
      </section>

    </div>
  )
}
