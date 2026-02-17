// CardPreview.tsx — Renders the profile card with avatar + text
import type { AvatarConfig, CardConfig } from '../App'
import AvatarSvg from './AvatarSvg'

interface Props {
  avatar: AvatarConfig
  card: CardConfig
  cardRef?: React.RefObject<HTMLDivElement | null>
}

type TemplateStyle = {
  card: React.CSSProperties
  inner: React.CSSProperties
  name: React.CSSProperties
  title: React.CSSProperties
  tag: React.CSSProperties
  comment: React.CSSProperties
  divider: React.CSSProperties
  links: React.CSSProperties
}

function getTemplateStyle(template: string, bg: { from: string; to: string }): TemplateStyle {
  const isFlat = bg.from === bg.to

  const base: TemplateStyle = {
    card: {
      background: isFlat ? bg.from : `linear-gradient(135deg, ${bg.from}, ${bg.to})`,
      borderRadius: '20px',
      padding: '28px 24px 24px',
      width: '320px',
      maxWidth: '100%',
      minHeight: '420px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      boxSizing: 'border-box',
      fontFamily: `'Segoe UI', 'Helvetica Neue', Arial, sans-serif`,
    },
    inner: { width: '100%', textAlign: 'center' },
    name: { fontSize: '22px', fontWeight: '700', color: '#fff', marginTop: '12px', letterSpacing: '0.02em' },
    title: { fontSize: '13px', color: 'rgba(255,255,255,0.8)', marginTop: '4px', letterSpacing: '0.05em' },
    tag: {
      display: 'inline-block', background: 'rgba(255,255,255,0.2)',
      color: '#fff', borderRadius: '20px', padding: '3px 12px',
      fontSize: '12px', margin: '3px 2px',
    },
    comment: { fontSize: '13px', color: 'rgba(255,255,255,0.9)', marginTop: '10px', lineHeight: '1.6', fontStyle: 'italic' },
    divider: { width: '40px', height: '2px', background: 'rgba(255,255,255,0.4)', margin: '14px auto', borderRadius: '2px' },
    links: { fontSize: '13px', color: 'rgba(255,255,255,0.85)', marginTop: '4px' },
  }

  switch (template) {
    case 'rounded':
      return { ...base, card: { ...base.card, borderRadius: '32px' } }

    case 'minimal':
      return {
        ...base,
        card: {
          ...base.card,
          background: '#fff',
          border: '1px solid #e8e8e8',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        },
        name: { ...base.name, color: '#1a1a2e' },
        title: { ...base.title, color: '#666' },
        tag: { ...base.tag, background: '#f0f0f0', color: '#444' },
        comment: { ...base.comment, color: '#555' },
        divider: { ...base.divider, background: '#ddd' },
        links: { ...base.links, color: '#888' },
      }

    case 'dark':
      return {
        ...base,
        card: {
          ...base.card,
          background: '#0f0f1a',
          border: '1px solid #2a2a3e',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        },
        name: { ...base.name, color: '#e8e8ff' },
        title: { ...base.title, color: '#8888bb' },
        tag: { ...base.tag, background: '#1e1e3a', color: '#aaaaff' },
        comment: { ...base.comment, color: '#9999cc' },
        divider: { ...base.divider, background: '#3a3a5e' },
        links: { ...base.links, color: '#7777bb' },
      }

    case 'pastel':
      return {
        ...base,
        card: {
          ...base.card,
          background: isFlat ? bg.from : `linear-gradient(135deg, ${bg.from}cc, ${bg.to}cc)`,
          border: '2px solid rgba(255,255,255,0.6)',
          backdropFilter: 'blur(10px)',
        },
        name: { ...base.name, color: '#4a3060', textShadow: '0 1px 2px rgba(255,255,255,0.5)' },
        title: { ...base.title, color: '#6a5080' },
        tag: { ...base.tag, background: 'rgba(255,255,255,0.5)', color: '#5a4070' },
        comment: { ...base.comment, color: '#5a4070' },
        divider: { ...base.divider, background: 'rgba(100,80,140,0.3)' },
        links: { ...base.links, color: '#7a6090' },
      }

    case 'bold':
      return {
        ...base,
        card: {
          ...base.card,
          background: isFlat ? bg.from : `linear-gradient(135deg, ${bg.from}, ${bg.to})`,
          border: '4px solid #fff',
          boxShadow: '6px 6px 0px rgba(0,0,0,0.3)',
        },
        name: { ...base.name, fontSize: '26px', letterSpacing: '0.04em', textTransform: 'uppercase' },
        divider: { ...base.divider, width: '60px', height: '4px', background: 'rgba(255,255,255,0.6)' },
      }

    case 'glass':
      return {
        ...base,
        card: {
          ...base.card,
          background: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.3)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        },
      }

    case 'retro':
      return {
        ...base,
        card: {
          ...base.card,
          background: isFlat ? bg.from : `linear-gradient(135deg, ${bg.from}, ${bg.to})`,
          border: '3px solid #fff',
          boxShadow: '4px 4px 0 #000, 8px 8px 0 rgba(0,0,0,0.2)',
          borderRadius: '8px',
          fontFamily: `'Courier New', monospace`,
        },
        name: { ...base.name, fontFamily: `'Courier New', monospace`, letterSpacing: '0.1em' },
        title: { ...base.title, fontFamily: `'Courier New', monospace` },
        tag: { ...base.tag, borderRadius: '0', border: '1px solid rgba(255,255,255,0.5)' },
      }

    case 'neon':
      return {
        ...base,
        card: {
          ...base.card,
          background: '#050510',
          border: '1px solid #00ffcc',
          boxShadow: '0 0 20px #00ffcc44, 0 0 60px #00ffcc22, inset 0 0 20px #00ffcc11',
        },
        name: { ...base.name, color: '#00ffcc', textShadow: '0 0 10px #00ffcc, 0 0 30px #00ffcc88' },
        title: { ...base.title, color: '#ff00aa', textShadow: '0 0 8px #ff00aa88' },
        tag: { ...base.tag, background: 'transparent', border: '1px solid #00ffcc88', color: '#00ffcc' },
        comment: { ...base.comment, color: '#aaaaff' },
        divider: { ...base.divider, background: '#00ffcc88', boxShadow: '0 0 6px #00ffcc' } as React.CSSProperties,
        links: { ...base.links, color: '#ff00aa88' },
      }

    case 'gradient':
    default:
      return base
  }
}

// Avatar frame styles
function getAvatarFrame(template: string) {
  const base: React.CSSProperties = {
    borderRadius: '50%',
    border: '4px solid rgba(255,255,255,0.8)',
    boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
    overflow: 'hidden',
    width: '120px',
    height: '120px',
  }
  switch (template) {
    case 'bold':   return { ...base, border: '5px solid #fff', boxShadow: '4px 4px 0 rgba(0,0,0,0.3)' }
    case 'retro':  return { ...base, borderRadius: '8px', border: '3px solid #fff' }
    case 'neon':   return { ...base, border: '3px solid #00ffcc', boxShadow: '0 0 15px #00ffcc88' }
    case 'minimal':return { ...base, border: '3px solid #e0e0e0', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }
    case 'dark':   return { ...base, border: '3px solid #3a3a5e', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }
    default:       return base
  }
}

export default function CardPreview({ avatar, card, cardRef }: Props) {
  const style = getTemplateStyle(card.template, card.bg)
  const frameStyle = getAvatarFrame(card.template)

  const tags = card.tags.split(/[,、]+/).map(t => t.trim()).filter(Boolean)
  const links = card.links.split(/\n/).map(l => l.trim()).filter(Boolean)

  return (
    <div ref={cardRef} style={style.card}>
      {/* Avatar */}
      <div style={frameStyle}>
        <AvatarSvg config={avatar} size={120}/>
      </div>

      {/* Name */}
      <div style={style.inner}>
        <div style={style.name}>{card.name || 'あなたの名前'}</div>

        {/* Title/Role */}
        {card.title && (
          <div style={style.title}>{card.title}</div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ marginTop: '10px' }}>
            {tags.map((tag, i) => (
              <span key={i} style={style.tag}>#{tag}</span>
            ))}
          </div>
        )}

        {/* Divider */}
        <div style={style.divider}/>

        {/* Comment */}
        {card.comment && (
          <div style={style.comment}>"{card.comment}"</div>
        )}

        {/* Links / SNS */}
        {links.length > 0 && (
          <div style={{ marginTop: '12px' }}>
            {links.map((link, i) => (
              <div key={i} style={style.links}>{link}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
