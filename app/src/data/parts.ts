// ========================================================
// Avatar Parts Data — SVG-based flat design
// Coordinate system: 200x200 viewBox
// ========================================================

export type PartItem = {
  id: string
  label: string
  path: string  // SVG path or shape descriptor
}

// ---- Skin tones ----
export const SKIN_TONES = [
  { id: 'light1',  label: '白肌',     color: '#FDDBB4' },
  { id: 'light2',  label: 'やや白',   color: '#F5C99B' },
  { id: 'medium1', label: 'ナチュラル', color: '#E8A87C' },
  { id: 'medium2', label: 'ブラウン',  color: '#C68642' },
  { id: 'dark1',   label: 'ダーク',    color: '#8D5524' },
  { id: 'dark2',   label: 'ディープ',  color: '#5C3317' },
]

// ---- Face shapes ----
export const FACE_SHAPES = [
  { id: 'round',   label: '丸顔',     rx: 72, ry: 80 },
  { id: 'oval',    label: '卵型',     rx: 65, ry: 85 },
  { id: 'square',  label: '四角顔',   rx: 55, ry: 72 },
  { id: 'heart',   label: 'ハート',   rx: 68, ry: 75 },
  { id: 'wide',    label: 'ワイド',   rx: 80, ry: 68 },
]

// ---- Hair styles (SVG path, drawn over face) ----
export const HAIR_STYLES = [
  {
    id: 'short_neat',
    label: 'ショート',
    path: 'M100,50 C55,50 28,65 28,100 C28,88 35,78 45,72 C45,60 68,48 100,48 C132,48 155,60 155,72 C165,78 172,88 172,100 C172,65 145,50 100,50 Z',
  },
  {
    id: 'medium_wave',
    label: 'ミディアム',
    path: 'M100,45 C55,45 25,62 25,100 C25,86 32,76 42,70 C40,52 65,40 100,40 C135,40 160,52 158,70 C168,76 175,86 175,100 C175,62 145,45 100,45 Z M28,105 C26,115 26,125 28,130 M172,105 C174,115 174,125 172,130',
  },
  {
    id: 'long_straight',
    label: 'ロング',
    path: 'M100,42 C55,42 22,60 22,100 C22,86 30,74 40,68 C38,50 62,38 100,38 C138,38 162,50 160,68 C170,74 178,86 178,100 C178,60 145,42 100,42 Z M30,105 C28,125 28,145 32,160 M170,105 C172,125 172,145 168,160',
  },
  {
    id: 'bob',
    label: 'ボブ',
    path: 'M100,48 C55,48 27,64 27,102 C27,118 30,128 35,135 C35,120 38,110 42,105 C40,60 65,44 100,44 C135,44 160,60 158,105 C162,110 165,120 165,135 C170,128 173,118 173,102 C173,64 145,48 100,48 Z',
  },
  {
    id: 'ponytail',
    label: 'ポニーテール',
    path: 'M100,45 C58,45 28,62 28,100 C28,86 35,76 45,70 C43,52 67,40 100,40 C133,40 157,52 155,70 C165,76 172,86 172,100 C172,62 142,45 100,45 Z M148,68 C155,60 162,55 168,60 C165,68 162,80 158,90 C154,82 150,74 148,68 Z',
  },
  {
    id: 'curly',
    label: 'カーリー',
    path: 'M100,48 C55,48 26,65 26,100 C28,86 35,75 45,68 M155,68 C165,75 172,86 174,100 C174,65 145,48 100,48 Z M45,68 C42,58 48,50 55,52 C60,54 62,62 58,70 M155,68 C158,58 152,50 145,52 C140,54 138,62 142,70 M55,52 C60,44 70,40 80,42 C85,44 88,50 84,56 M145,52 C140,44 130,40 120,42 C115,44 112,50 116,56',
  },
  {
    id: 'bun',
    label: 'お団子',
    path: 'M100,50 C58,50 28,66 28,102 C28,88 35,78 45,72 C43,56 66,44 100,44 C134,44 157,56 155,72 C165,78 172,88 172,102 C172,66 142,50 100,50 Z M82,36 C82,24 118,24 118,36 C118,48 82,48 82,36 Z',
  },
  {
    id: 'none',
    label: 'なし',
    path: '',
  },
]

// ---- Hair colors ----
export const HAIR_COLORS = [
  { id: 'black',   label: 'ブラック',  color: '#1a1008' },
  { id: 'darkbrown', label: 'ダークブラウン', color: '#3b1f0a' },
  { id: 'brown',   label: 'ブラウン',  color: '#6b3a1f' },
  { id: 'auburn',  label: 'オーバーン', color: '#922724' },
  { id: 'blonde',  label: 'ブロンド',  color: '#c8a951' },
  { id: 'lightblonde', label: 'ライトブロンド', color: '#e8d48b' },
  { id: 'gray',    label: 'グレー',    color: '#9e9e9e' },
  { id: 'white',   label: 'ホワイト',  color: '#e8e8e8' },
  { id: 'red',     label: 'レッド',    color: '#c0392b' },
  { id: 'pink',    label: 'ピンク',    color: '#e91e8c' },
  { id: 'blue',    label: 'ブルー',    color: '#2980b9' },
  { id: 'purple',  label: 'パープル',  color: '#8e44ad' },
]

// ---- Eyes ----
export type EyeItem = { id: string; label: string }
export const EYE_STYLES: EyeItem[] = [
  { id: 'normal',   label: '普通' },
  { id: 'smile',    label: 'スマイル' },
  { id: 'wide',     label: '大きい' },
  { id: 'narrow',   label: '細め' },
  { id: 'wink',     label: 'ウィンク' },
  { id: 'star',     label: 'キラキラ' },
]

// ---- Eyebrows ----
export const EYEBROW_STYLES = [
  { id: 'normal',   label: '普通' },
  { id: 'thick',    label: '太め' },
  { id: 'thin',     label: '細め' },
  { id: 'raised',   label: '上げ' },
  { id: 'angry',    label: '怒り' },
]

// ---- Mouth ----
export const MOUTH_STYLES = [
  { id: 'smile',    label: '笑顔' },
  { id: 'grin',     label: '大笑い' },
  { id: 'neutral',  label: 'ニュートラル' },
  { id: 'smirk',    label: 'ニヤリ' },
  { id: 'open',     label: '口開け' },
  { id: 'sad',      label: '困り' },
]

// ---- Accessories ----
export const ACCESSORIES = [
  { id: 'none',       label: 'なし' },
  { id: 'glasses',    label: 'メガネ' },
  { id: 'sunglasses', label: 'サングラス' },
  { id: 'monocle',    label: 'モノクル' },
  { id: 'earring',    label: 'ピアス' },
  { id: 'headband',   label: 'ヘアバンド' },
  { id: 'hat_cap',    label: 'キャップ' },
  { id: 'hat_beanie', label: 'ニット帽' },
]

// ---- Tops / Clothes ----
export const TOPS = [
  { id: 'tshirt',    label: 'Tシャツ',      color1: '#3498db', color2: '#2980b9' },
  { id: 'suit',      label: 'スーツ',        color1: '#2c3e50', color2: '#1a252f' },
  { id: 'hoodie',    label: 'パーカー',      color1: '#7f8c8d', color2: '#636e72' },
  { id: 'sweater',   label: 'セーター',      color1: '#e74c3c', color2: '#c0392b' },
  { id: 'stripe',    label: 'ストライプ',    color1: '#ecf0f1', color2: '#bdc3c7' },
  { id: 'collar',    label: 'カラーシャツ',  color1: '#27ae60', color2: '#1e8449' },
  { id: 'tanktop',   label: 'タンクトップ',  color1: '#f39c12', color2: '#d68910' },
  { id: 'blazer',    label: 'ジャケット',    color1: '#8e44ad', color2: '#6c3483' },
]

// ---- Background styles ----
export const BG_STYLES = [
  { id: 'gradient_blue',    label: 'ブルー',       from: '#667eea', to: '#764ba2' },
  { id: 'gradient_peach',   label: 'ピーチ',       from: '#f093fb', to: '#f5576c' },
  { id: 'gradient_green',   label: 'グリーン',     from: '#4facfe', to: '#00f2fe' },
  { id: 'gradient_sunset',  label: 'サンセット',   from: '#fa709a', to: '#fee140' },
  { id: 'gradient_mint',    label: 'ミント',       from: '#0fd850', to: '#f9f047' },
  { id: 'gradient_night',   label: 'ナイト',       from: '#2c3e50', to: '#4ca1af' },
  { id: 'solid_white',      label: 'ホワイト',     from: '#ffffff', to: '#ffffff' },
  { id: 'solid_black',      label: 'ブラック',     from: '#1a1a2e', to: '#1a1a2e' },
  { id: 'solid_cream',      label: 'クリーム',     from: '#fdf6ec', to: '#fdf6ec' },
  { id: 'solid_sky',        label: 'スカイ',       from: '#87ceeb', to: '#87ceeb' },
]

// ---- Card template styles ----
export const CARD_TEMPLATES = [
  { id: 'modern',    label: 'モダン',    desc: 'シンプルでスタイリッシュ' },
  { id: 'rounded',   label: 'ラウンド',  desc: '柔らかい丸みのあるデザイン' },
  { id: 'gradient',  label: 'グラデーション', desc: '鮮やかなグラデーション' },
  { id: 'minimal',   label: 'ミニマル',  desc: '余白を活かしたミニマル' },
  { id: 'dark',      label: 'ダーク',    desc: 'クールなダークテーマ' },
  { id: 'pastel',    label: 'パステル',  desc: 'やわらかいパステルカラー' },
  { id: 'bold',      label: 'ボールド',  desc: '太いフレームで存在感' },
  { id: 'glass',     label: 'グラス',    desc: 'ガラスモーフィズム風' },
  { id: 'retro',     label: 'レトロ',    desc: 'ポップでレトロなスタイル' },
  { id: 'neon',      label: 'ネオン',    desc: 'サイバーパンク風ネオン' },
]

// ---- Emotion / Expression presets ----
export const EXPRESSIONS = [
  { id: 'happy',    label: '😊 ハッピー',   eyes: 'smile',  mouth: 'smile',   eyebrow: 'normal' },
  { id: 'grin',     label: '😁 大笑い',     eyes: 'wide',   mouth: 'grin',    eyebrow: 'raised' },
  { id: 'cool',     label: '😎 クール',     eyes: 'narrow', mouth: 'smirk',   eyebrow: 'normal' },
  { id: 'wink',     label: '😉 ウィンク',   eyes: 'wink',   mouth: 'smile',   eyebrow: 'raised' },
  { id: 'neutral',  label: '😐 ニュートラル', eyes: 'normal', mouth: 'neutral', eyebrow: 'normal' },
  { id: 'sad',      label: '😢 困り顔',     eyes: 'normal', mouth: 'sad',     eyebrow: 'angry'  },
  { id: 'star',     label: '🤩 キラキラ',   eyes: 'star',   mouth: 'open',    eyebrow: 'raised' },
  { id: 'angry',    label: '😤 怒り',       eyes: 'narrow', mouth: 'neutral', eyebrow: 'angry'  },
]
