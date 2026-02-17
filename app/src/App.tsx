import { useState, useRef } from 'react'
import './App.css'
import { SKIN_TONES, FACE_SHAPES, HAIR_STYLES, HAIR_COLORS, TOPS, BG_STYLES, CARD_TEMPLATES } from './data/parts'
import AvatarPanel from './components/AvatarPanel'
import CardPanel from './components/CardPanel'
import ExportPanel from './components/ExportPanel'
import CardPreview from './components/CardPreview'

// ---- Types ----
export type AvatarConfig = {
  skinColor: string
  faceShape: { id: string; label: string; rx: number; ry: number }
  hairStyle: { id: string; label: string; path: string }
  hairColor: { id: string; label: string; color: string }
  eyeStyle: string
  eyebrowStyle: string
  mouthStyle: string
  showBlush: boolean
  accessory: string
  top: { id: string; label: string; color1: string; color2: string }
}

export type CardConfig = {
  name: string
  title: string
  tags: string
  comment: string
  links: string
  template: string
  bg: { id: string; label: string; from: string; to: string }
}

const DEFAULT_AVATAR: AvatarConfig = {
  skinColor: SKIN_TONES[1].color,
  faceShape: FACE_SHAPES[0],
  hairStyle: HAIR_STYLES[0],
  hairColor: HAIR_COLORS[0],
  eyeStyle: 'normal',
  eyebrowStyle: 'normal',
  mouthStyle: 'smile',
  showBlush: false,
  accessory: 'none',
  top: TOPS[0],
}

const DEFAULT_CARD: CardConfig = {
  name: 'あなたの名前',
  title: 'フリーランスエンジニア',
  tags: 'TypeScript, React, コーヒー好き',
  comment: 'コードと珈琲で生きています☕',
  links: '@yourhandle',
  template: CARD_TEMPLATES[0].id,
  bg: BG_STYLES[0],
}

type Tab = 'avatar' | 'card' | 'export'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'avatar', label: 'アバター', icon: '🧑' },
  { id: 'card',   label: 'カード',   icon: '🪪' },
  { id: 'export', label: 'エクスポート', icon: '⬇' },
]

export default function App() {
  const [avatar, setAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR)
  const [card, setCard] = useState<CardConfig>(DEFAULT_CARD)
  const [activeTab, setActiveTab] = useState<Tab>('avatar')
  const cardRef = useRef<HTMLDivElement | null>(null)

  const updateAvatar = (patch: Partial<AvatarConfig>) =>
    setAvatar(prev => ({ ...prev, ...patch }))

  const updateCard = (patch: Partial<CardConfig>) =>
    setCard(prev => ({ ...prev, ...patch }))

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🧑‍🎨</span>
            <span className="logo-text">Avatar Card Maker</span>
          </div>
          <p className="tagline">自分だけのアバターとプロフカードを作ろう</p>
        </div>
      </header>

      <main className="workspace">
        {/* ---- Left: Controls ---- */}
        <div className="controls">
          {/* Tab navigation */}
          <div className="tabs">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="panel-body">
            {activeTab === 'avatar' && (
              <AvatarPanel config={avatar} onChange={updateAvatar}/>
            )}
            {activeTab === 'card' && (
              <CardPanel config={card} onChange={updateCard}/>
            )}
            {activeTab === 'export' && (
              <ExportPanel avatar={avatar} card={card} cardRef={cardRef}/>
            )}
          </div>
        </div>

        {/* ---- Right: Preview ---- */}
        <div className="preview-area">
          <p className="preview-hint">プレビュー（右クリックで画像保存も可）</p>
          <div className="preview-card-wrap">
            <CardPreview avatar={avatar} card={card} cardRef={cardRef}/>
          </div>
          <div className="preview-badge">
            <span>✨ リアルタイムプレビュー</span>
          </div>
        </div>
      </main>
    </div>
  )
}
