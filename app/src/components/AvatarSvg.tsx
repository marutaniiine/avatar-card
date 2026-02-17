// AvatarSvg.tsx — Pure SVG avatar renderer
import type { AvatarConfig } from '../App'

interface Props {
  config: AvatarConfig
  size?: number
}

// ---- Eye renderer ----
function renderEyes(style: string, _skinColor: string) {
  const eyeColor = '#2c3e50'
  const white = '#ffffff'
  const lx = 76, rx = 124, ey = 108

  switch (style) {
    case 'smile':
      return (
        <g>
          <path d={`M${lx-10},${ey} Q${lx},${ey+10} ${lx+10},${ey}`} fill="none" stroke={eyeColor} strokeWidth="3" strokeLinecap="round"/>
          <path d={`M${rx-10},${ey} Q${rx},${ey+10} ${rx+10},${ey}`} fill="none" stroke={eyeColor} strokeWidth="3" strokeLinecap="round"/>
        </g>
      )
    case 'wide':
      return (
        <g>
          <ellipse cx={lx} cy={ey} rx="13" ry="14" fill={white}/>
          <ellipse cx={lx} cy={ey} rx="8" ry="9" fill={eyeColor}/>
          <ellipse cx={lx+3} cy={ey-3} rx="3" ry="3" fill={white}/>
          <ellipse cx={rx} cy={ey} rx="13" ry="14" fill={white}/>
          <ellipse cx={rx} cy={ey} rx="8" ry="9" fill={eyeColor}/>
          <ellipse cx={rx+3} cy={ey-3} rx="3" ry="3" fill={white}/>
        </g>
      )
    case 'narrow':
      return (
        <g>
          <ellipse cx={lx} cy={ey} rx="12" ry="6" fill={white}/>
          <ellipse cx={lx} cy={ey} rx="7" ry="4" fill={eyeColor}/>
          <ellipse cx={rx} cy={ey} rx="12" ry="6" fill={white}/>
          <ellipse cx={rx} cy={ey} rx="7" ry="4" fill={eyeColor}/>
        </g>
      )
    case 'wink':
      return (
        <g>
          <ellipse cx={lx} cy={ey} rx="12" ry="11" fill={white}/>
          <ellipse cx={lx} cy={ey} rx="7" ry="7" fill={eyeColor}/>
          <ellipse cx={lx+3} cy={ey-3} rx="2.5" ry="2.5" fill={white}/>
          <path d={`M${rx-10},${ey} Q${rx},${ey+8} ${rx+10},${ey}`} fill="none" stroke={eyeColor} strokeWidth="3" strokeLinecap="round"/>
        </g>
      )
    case 'star':
      return (
        <g>
          {[lx, rx].map((cx, i) => (
            <g key={i}>
              <polygon
                points={`${cx},${ey-12} ${cx+4},${ey-4} ${cx+12},${ey-4} ${cx+6},${ey+2} ${cx+8},${ey+10} ${cx},${ey+5} ${cx-8},${ey+10} ${cx-6},${ey+2} ${cx-12},${ey-4} ${cx-4},${ey-4}`}
                fill="#f1c40f"
                stroke="#e67e22"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>
      )
    default: // normal
      return (
        <g>
          <ellipse cx={lx} cy={ey} rx="12" ry="11" fill={white}/>
          <ellipse cx={lx} cy={ey} rx="7" ry="7" fill={eyeColor}/>
          <ellipse cx={lx+3} cy={ey-3} rx="2.5" ry="2.5" fill={white}/>
          <ellipse cx={rx} cy={ey} rx="12" ry="11" fill={white}/>
          <ellipse cx={rx} cy={ey} rx="7" ry="7" fill={eyeColor}/>
          <ellipse cx={rx+3} cy={ey-3} rx="2.5" ry="2.5" fill={white}/>
        </g>
      )
  }
}

// ---- Eyebrow renderer ----
function renderEyebrows(style: string, hairColor: string) {
  const lx = 76, rx = 124, by = 94
  const lightColors = ['#e8e8e8', '#c8a951', '#e8d48b', '#ffffff']
  const color = lightColors.includes(hairColor) ? '#5a4030' : hairColor

  switch (style) {
    case 'thick':
      return (
        <g>
          <path d={`M${lx-13},${by} Q${lx},${by-4} ${lx+13},${by}`} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"/>
          <path d={`M${rx-13},${by} Q${rx},${by-4} ${rx+13},${by}`} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"/>
        </g>
      )
    case 'thin':
      return (
        <g>
          <path d={`M${lx-12},${by-2} Q${lx},${by-5} ${lx+12},${by-2}`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"/>
          <path d={`M${rx-12},${by-2} Q${rx},${by-5} ${rx+12},${by-2}`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        </g>
      )
    case 'raised':
      return (
        <g>
          <path d={`M${lx-12},${by+2} Q${lx},${by-8} ${lx+12},${by-2}`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/>
          <path d={`M${rx-12},${by-2} Q${rx},${by-8} ${rx+12},${by+2}`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/>
        </g>
      )
    case 'angry':
      return (
        <g>
          <path d={`M${lx-12},${by-4} Q${lx},${by+2} ${lx+12},${by}`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/>
          <path d={`M${rx-12},${by} Q${rx},${by+2} ${rx+12},${by-4}`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/>
        </g>
      )
    default: // normal
      return (
        <g>
          <path d={`M${lx-12},${by} Q${lx},${by-6} ${lx+12},${by}`} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
          <path d={`M${rx-12},${by} Q${rx},${by-6} ${rx+12},${by}`} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      )
  }
}

// ---- Mouth renderer ----
function renderMouth(style: string, _skinColor: string) {
  const mx = 100, my = 135

  switch (style) {
    case 'grin':
      return (
        <g>
          <path d={`M${mx-18},${my} Q${mx},${my+18} ${mx+18},${my}`} fill="#e8a27a" stroke="#c0392b" strokeWidth="1.5"/>
          <ellipse cx={mx} cy={my+10} rx="12" ry="7" fill="#ffffff"/>
        </g>
      )
    case 'neutral':
      return <path d={`M${mx-14},${my+2} L${mx+14},${my+2}`} fill="none" stroke="#8d6e63" strokeWidth="3" strokeLinecap="round"/>
    case 'smirk':
      return <path d={`M${mx-10},${my+4} Q${mx+4},${my-2} ${mx+16},${my}`} fill="none" stroke="#8d6e63" strokeWidth="3" strokeLinecap="round"/>
    case 'open':
      return (
        <g>
          <path d={`M${mx-16},${my} Q${mx},${my+20} ${mx+16},${my}`} fill="#c0392b" stroke="#a93226" strokeWidth="1.5"/>
          <ellipse cx={mx} cy={my+12} rx="10" ry="6" fill="#e8a27a"/>
        </g>
      )
    case 'sad':
      return <path d={`M${mx-14},${my+8} Q${mx},${my} ${mx+14},${my+8}`} fill="none" stroke="#8d6e63" strokeWidth="3" strokeLinecap="round"/>
    default: // smile
      return <path d={`M${mx-15},${my} Q${mx},${my+14} ${mx+15},${my}`} fill="none" stroke="#8d6e63" strokeWidth="3" strokeLinecap="round"/>
  }
}

// ---- Accessory renderer ----
function renderAccessory(id: string, _skinColor: string) {
  switch (id) {
    case 'glasses':
      return (
        <g fill="none" stroke="#2c3e50" strokeWidth="2.5">
          <rect x="62" y="102" width="26" height="18" rx="8"/>
          <rect x="112" y="102" width="26" height="18" rx="8"/>
          <line x1="88" y1="111" x2="112" y2="111"/>
          <line x1="62" y1="111" x2="50" y2="113"/>
          <line x1="138" y1="111" x2="150" y2="113"/>
        </g>
      )
    case 'sunglasses':
      return (
        <g>
          <rect x="62" y="103" width="28" height="16" rx="5" fill="#2c3e50" opacity="0.9"/>
          <rect x="110" y="103" width="28" height="16" rx="5" fill="#2c3e50" opacity="0.9"/>
          <line x1="90" y1="111" x2="110" y2="111" stroke="#555" strokeWidth="2"/>
          <line x1="62" y1="111" x2="52" y2="113" stroke="#555" strokeWidth="2"/>
          <line x1="138" y1="111" x2="148" y2="113" stroke="#555" strokeWidth="2"/>
        </g>
      )
    case 'monocle':
      return (
        <g fill="none" stroke="#c0a060" strokeWidth="2.5">
          <circle cx="124" cy="111" r="14"/>
          <line x1="138" y1="120" x2="144" y2="130"/>
        </g>
      )
    case 'earring':
      return (
        <g>
          <circle cx="28" cy="115" r="5" fill="#f1c40f" stroke="#e67e22" strokeWidth="1"/>
          <circle cx="172" cy="115" r="5" fill="#f1c40f" stroke="#e67e22" strokeWidth="1"/>
        </g>
      )
    case 'headband':
      return (
        <g>
          <path d="M28,92 Q100,75 172,92" fill="none" stroke="#e74c3c" strokeWidth="10" strokeLinecap="round"/>
        </g>
      )
    case 'hat_cap':
      return (
        <g>
          <ellipse cx="100" cy="68" rx="55" ry="12" fill="#2c3e50"/>
          <path d="M45,68 Q45,42 100,38 Q155,42 155,68 Z" fill="#34495e"/>
          <ellipse cx="100" cy="68" rx="72" ry="8" fill="#2c3e50"/>
        </g>
      )
    case 'hat_beanie':
      return (
        <g>
          <path d="M32,100 Q30,60 100,45 Q170,60 168,100 Z" fill="#e74c3c"/>
          <path d="M32,100 Q50,90 100,88 Q150,90 168,100" fill="none" stroke="#c0392b" strokeWidth="4"/>
          <circle cx="100" cy="45" r="10" fill="#c0392b"/>
          <path d="M30,100 Q32,104 35,104 Q100,100 165,104 Q168,104 170,100" fill="#c0392b" stroke="#a93226" strokeWidth="1"/>
        </g>
      )
    default:
      return null
  }
}

// ---- Clothes renderer ----
function renderClothes(id: string, color1: string, color2: string) {
  const baseY = 170

  switch (id) {
    case 'suit':
      return (
        <g>
          <path d={`M40,${baseY} Q50,160 65,158 L100,165 L135,158 Q150,160 160,${baseY}`} fill={color1}/>
          <path d="M100,165 L88,158 L84,170 L100,200 L116,170 L112,158 Z" fill={color2}/>
          {/* tie */}
          <path d="M96,164 L100,190 L104,164 L101,158 Z" fill="#e74c3c"/>
          <path d="M97,162 L103,162 L104,164 L96,164 Z" fill="#c0392b"/>
        </g>
      )
    case 'stripe':
      return (
        <g>
          <path d={`M38,${baseY} Q50,158 68,155 L100,162 L132,155 Q150,158 162,${baseY}`} fill={color1}/>
          {[0,1,2,3,4].map(i => (
            <line key={i} x1={55+i*16} y1={baseY} x2={62+i*14} y2={158} stroke={color2} strokeWidth="3"/>
          ))}
        </g>
      )
    case 'blazer':
      return (
        <g>
          <path d={`M38,${baseY} Q50,158 65,155 L100,162 L135,155 Q150,158 162,${baseY}`} fill={color1}/>
          {/* lapels */}
          <path d="M100,162 L88,155 L78,160 L100,200" fill={color2}/>
          <path d="M100,162 L112,155 L122,160 L100,200" fill={color2}/>
          {/* pocket */}
          <rect x="114" y="163" width="14" height="8" rx="2" fill={color2} opacity="0.7"/>
        </g>
      )
    case 'hoodie':
      return (
        <g>
          <path d={`M38,${baseY} Q48,156 65,153 L100,160 L135,153 Q152,156 162,${baseY}`} fill={color1}/>
          {/* hood strings */}
          <path d="M94,153 L92,170" fill="none" stroke={color2} strokeWidth="2" strokeLinecap="round"/>
          <path d="M106,153 L108,170" fill="none" stroke={color2} strokeWidth="2" strokeLinecap="round"/>
          {/* kangaroo pocket */}
          <path d="M80,168 Q100,163 120,168 Q120,182 100,184 Q80,182 80,168 Z" fill={color2} opacity="0.5"/>
        </g>
      )
    case 'collar':
      return (
        <g>
          <path d={`M38,${baseY} Q50,158 68,155 L100,162 L132,155 Q150,158 162,${baseY}`} fill={color1}/>
          {/* collar */}
          <path d="M100,162 L90,154 L84,158 L100,175" fill={color2}/>
          <path d="M100,162 L110,154 L116,158 L100,175" fill={color2}/>
          {/* buttons */}
          {[0,1,2].map(i => (
            <circle key={i} cx="100" cy={168+i*8} r="2.5" fill={color2}/>
          ))}
        </g>
      )
    case 'sweater':
      return (
        <g>
          <path d={`M38,${baseY} Q48,156 66,153 L100,160 L134,153 Q152,156 162,${baseY}`} fill={color1}/>
          {/* neck rib */}
          <path d="M84,153 Q100,147 116,153" fill="none" stroke={color2} strokeWidth="5" strokeLinecap="round"/>
          {/* cable pattern hint */}
          {[0,1,2].map(i => (
            <line key={i} x1={72+i*18} y1={162} x2={75+i*18} y2={baseY} stroke={color2} strokeWidth="1.5" strokeDasharray="3,3"/>
          ))}
        </g>
      )
    case 'tanktop':
      return (
        <g>
          <path d={`M50,${baseY} Q58,158 72,155 L100,160 L128,155 Q142,158 150,${baseY}`} fill={color1}/>
          {/* straps */}
          <path d="M85,155 L80,140 Q82,136 86,138 L90,155" fill={color1}/>
          <path d="M115,155 L120,140 Q118,136 114,138 L110,155" fill={color1}/>
        </g>
      )
    default: // tshirt
      return (
        <g>
          <path d={`M38,${baseY} Q50,158 68,155 L100,162 L132,155 Q150,158 162,${baseY}`} fill={color1}/>
          {/* sleeves */}
          <path d="M68,155 L52,145 L38,160 Q50,165 62,170 Z" fill={color1}/>
          <path d="M132,155 L148,145 L162,160 Q150,165 138,170 Z" fill={color1}/>
        </g>
      )
  }
}

// ---- Nose ----
function renderNose(_skinColor: string) {
  return (
    <path d="M96,118 Q100,128 104,118" fill="none" stroke="#c09060" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
  )
}

// ---- Cheeks / blush ----
function renderBlush(show: boolean) {
  if (!show) return null
  return (
    <g opacity="0.35">
      <ellipse cx="58" cy="125" rx="14" ry="8" fill="#ff6b8a"/>
      <ellipse cx="142" cy="125" rx="14" ry="8" fill="#ff6b8a"/>
    </g>
  )
}

// ======================================================
// Main AvatarSvg component
// ======================================================
export default function AvatarSvg({ config, size = 200 }: Props) {
  const skin = config.skinColor
  const hair = config.hairColor
  const hairStyle = config.hairStyle
  const faceShape = config.faceShape

  // Face dimensions from shape
  const rx = faceShape.rx
  const ry = faceShape.ry
  const cy = 110

  // ear color slightly darker
  const earColor = skin

  // clothes from config
  const top = config.top

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="アバタープレビュー"
    >
      {/* Clip to circle for avatar style */}
      <defs>
        <clipPath id="avatar-clip">
          <circle cx="100" cy="100" r="100"/>
        </clipPath>
      </defs>

      <g clipPath="url(#avatar-clip)">
        {/* Background — will be covered by card bg, so transparent here */}
        <circle cx="100" cy="100" r="100" fill="transparent"/>

        {/* Clothes (drawn behind neck/face) */}
        {renderClothes(top.id, top.color1, top.color2)}

        {/* Neck */}
        <rect x="88" y="158" width="24" height="22" rx="6" fill={skin}/>

        {/* Ears */}
        <ellipse cx={100 - rx + 4} cy={cy + 8} rx="10" ry="13" fill={earColor}/>
        <ellipse cx={100 + rx - 4} cy={cy + 8} rx="10" ry="13" fill={earColor}/>

        {/* Hair back layer (behind face) */}
        {hairStyle.id !== 'none' && (
          <path d={hairStyle.path} fill={hair.color} opacity="0.95"/>
        )}

        {/* Face */}
        <ellipse cx="100" cy={cy} rx={rx} ry={ry} fill={skin}/>

        {/* Blush */}
        {renderBlush(config.showBlush)}

        {/* Eyebrows */}
        {renderEyebrows(config.eyebrowStyle, hair.color)}

        {/* Eyes */}
        {renderEyes(config.eyeStyle, skin)}

        {/* Nose */}
        {renderNose(skin)}

        {/* Mouth */}
        {renderMouth(config.mouthStyle, skin)}

        {/* Accessory */}
        {renderAccessory(config.accessory, skin)}
      </g>
    </svg>
  )
}
