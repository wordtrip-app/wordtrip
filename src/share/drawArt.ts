import { APP_URL, type ShareArt, type ShareCard, type ShareTraveler } from './cards.ts'
import { wrap } from './draw.ts'
import { COURSE } from '../language.ts'
import { faceTint, homeCover as cover, SIGN } from '../components/pictures.ts'
import { VEHICLE_ICON } from '../components/vehicleIcon.ts'

// The illustrated share pictures (part of the new look, release.ts): the same
// 1080×1350 size as the plain cards, built from the app's own pictures (postcards, bosses, maps,
// covers and the traveler), on the cream of the app with a green footer.

const W = 1080
const H = 1350
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const HAND = '"Segoe Print", "Bradley Hand", "Comic Sans MS", cursive'
const CREAM = '#fbf5e9'
const GREEN = '#0f6e63'
const INK = '#173a36'
const MUTED = '#5b6b66'

type Ctx = CanvasRenderingContext2D
type Pictures = Record<string, HTMLImageElement>

const load = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = () => reject(new Error(`No picture: ${src}`))
  img.src = src
})

/** Every picture the card needs, loaded once. */
function picturesOf(art: ShareArt): string[] {
  const t = 'traveler' in art ? art.traveler : null
  const own = t ? [t.face, t.body, ...(t.pet ? [t.pet.face, t.pet.body] : [])] : []
  switch (art.kind) {
    case 'postcard': case 'stamp': return [art.picture, ...(art.boss ? [art.boss.picture] : []), ...own]
    case 'leg': return [art.map]
    case 'trailBoss': case 'conquest': return [art.picture]
    case 'week': case 'invite': return [art.scene, ...own]
    case 'caravan': case 'deck': return [art.cover, ...own]
    case 'album': return [art.scene, ...art.figures.map((f) => f.src)]
    default: return [cover, ...own]
  }
}

/** A picture filling a box (cut to fit), with rounded corners. */
function fill(ctx: Ctx, img: HTMLImageElement, x: number, y: number, w: number, h: number, r = 0, focusY = 0.5) {
  const scale = Math.max(w / img.width, h / img.height)
  const sw = w / scale
  const sh = h / scale
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.clip()
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) * focusY, sw, sh, x, y, w, h)
  ctx.restore()
}

function shadow(ctx: Ctx, on: boolean) {
  ctx.shadowColor = on ? 'rgba(0, 0, 0, 0.28)' : 'transparent'
  ctx.shadowBlur = on ? 30 : 0
  ctx.shadowOffsetY = on ? 10 : 0
}

/** A round picture with a cream ring; without a picture, a big letter or sign in the middle. */
function circle(ctx: Ctx, img: HTMLImageElement | null, cx: number, cy: number, r: number, sign = '') {
  ctx.save()
  shadow(ctx, true)
  ctx.fillStyle = CREAM
  ctx.beginPath()
  ctx.arc(cx, cy, r + 8, 0, Math.PI * 2)
  ctx.fill()
  shadow(ctx, false)
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = img ? faceTint(img.src) : '#e6efe9'
  ctx.fill()
  if (img) {
    ctx.clip()
    ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2)
  } else {
    ctx.fillStyle = GREEN
    ctx.font = `900 ${Math.round(r)}px ${FONT}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(sign, cx, cy + r * 0.05)
  }
  ctx.restore()
}

function text(ctx: Ctx, value: string, x: number, y: number, size: number, opts: { weight?: number; color?: string; align?: CanvasTextAlign; width?: number; lineHeight?: number; font?: string } = {}): number {
  ctx.fillStyle = opts.color ?? INK
  ctx.font = `${opts.weight ?? 400} ${size}px ${opts.font ?? FONT}`
  ctx.textAlign = opts.align ?? 'center'
  ctx.textBaseline = 'alphabetic'
  const lines = opts.width ? wrap(ctx, value, opts.width) : [value]
  for (const line of lines) {
    ctx.fillText(line, x, y)
    y += opts.lineHeight ?? size * 1.18
  }
  return y
}

/** The app's name on top, drawn last so no picture covers it. */
function header(ctx: Ctx, icon: HTMLImageElement) {
  ctx.font = `800 44px ${FONT}`
  const label = 'WordTrip'
  const w = ctx.measureText(label).width
  ctx.drawImage(icon, W / 2 - (w + 78) / 2, 22, 64, 64)
  text(ctx, label, W / 2 + 39, 70, 44, { weight: 800, color: GREEN })
}

function footer(ctx: Ctx) {
  ctx.fillStyle = GREEN
  ctx.fillRect(0, H - 120, W, 120)
  text(ctx, `De motorhome até ${COURSE.destination}, aprendendo ${COURSE.name}`, W / 2, H - 70, 32, { weight: 700, color: '#e6fffa' })
  text(ctx, APP_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, H - 30, 26, { color: '#b7e4da' })
}

const names = (t: ShareTraveler) => `${t.name}${t.pet ? ` e ${t.pet.name}` : ''} · ${t.motorhome}`

/** The traveler (and pet) by the motorhome, as an instant photo: white frame, tilt, faded colors. */
function polaroid(ctx: Ctx, p: Pictures, scene: string, t: ShareTraveler, x: number, y: number, w: number, caption: string, tilt: number) {
  const pad = 22
  const ph = Math.round((w - pad * 2) * 4 / 3)
  ctx.save()
  ctx.translate(x + w / 2, y)
  ctx.rotate(tilt)
  ctx.translate(-w / 2, 0)
  shadow(ctx, true)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, ph + pad + 80)
  shadow(ctx, false)
  const pw = w - pad * 2
  if ('filter' in ctx) ctx.filter = 'sepia(0.3) saturate(0.82) contrast(0.92) brightness(1.04)'
  fill(ctx, p[scene], pad, pad, pw, ph)
  const body = p[t.body]
  const bh = ph * 0.33
  ctx.drawImage(body, pad + pw * 0.07, pad + ph * 0.92 - bh, bh * body.width / body.height, bh)
  if (t.pet) {
    const pet = p[t.pet.body]
    const h = ph * 0.1
    ctx.drawImage(pet, pad + pw * 0.31, pad + ph * 0.92 - h, h * pet.width / pet.height, h)
  }
  if ('filter' in ctx) ctx.filter = 'none'
  const vignette = ctx.createRadialGradient(pad + pw / 2, pad + ph * 0.45, pw * 0.4, pad + pw / 2, pad + ph * 0.45, pw * 0.95)
  vignette.addColorStop(0, 'rgba(60, 40, 20, 0)')
  vignette.addColorStop(1, 'rgba(60, 40, 20, 0.3)')
  ctx.fillStyle = vignette
  ctx.fillRect(pad, pad, pw, ph)
  text(ctx, caption, w / 2, ph + pad + 55, 34, { font: HAND, color: '#3b3a36' })
  ctx.restore()
}

/** A photo of the travel album as an instant photo: the scene, the team with its shadows, the caption. */
function albumPhoto(ctx: Ctx, p: Pictures, art: Extract<ShareArt, { kind: 'album' }>, x: number, y: number, w: number, tilt: number) {
  const pad = 22
  const pw = w - pad * 2
  const ph = Math.round(pw * 4 / 3)
  ctx.save()
  ctx.translate(x + w / 2, y)
  ctx.rotate(tilt)
  ctx.translate(-w / 2, 0)
  shadow(ctx, true)
  ctx.fillStyle = '#fbf7ee'
  ctx.fillRect(0, 0, w, ph + pad + 110)
  shadow(ctx, false)
  ctx.save()
  ctx.beginPath()
  ctx.rect(pad, pad, pw, ph)
  ctx.clip()
  const vintage = 'sepia(0.3) saturate(0.82) contrast(0.92) brightness(1.04)'
  if ('filter' in ctx) ctx.filter = vintage
  fill(ctx, p[art.scene], pad, pad, pw, ph)
  for (const f of art.figures) {
    const img = p[f.src]
    const h = ph * f.height / 100
    const fw = h * img.width / img.height
    const cx = pad + pw * f.x / 100
    const feet = pad + ph * (1 - f.bottom / 100)
    // The cast shadow: the silhouette squashed on the ground, slanted away from the light.
    ctx.save()
    ctx.translate(cx, feet)
    ctx.transform(1, 0, -art.shadow.squash * art.shadow.slant, -art.shadow.squash, 0, 0)
    if (f.flip) ctx.scale(-1, 1)
    ctx.globalAlpha = art.shadow.alpha
    if ('filter' in ctx) ctx.filter = `brightness(0) blur(${art.shadow.blur * 2}px)`
    ctx.drawImage(img, -fw / 2, -h, fw, h)
    ctx.restore()
    ctx.save()
    if ('filter' in ctx) ctx.filter = art.night ? `${vintage} brightness(0.68) saturate(0.75)` : `${vintage} brightness(0.96) saturate(0.88)`
    ctx.translate(cx, feet)
    if (f.flip) ctx.scale(-1, 1)
    ctx.drawImage(img, -fw / 2, -h, fw, h)
    ctx.restore()
  }
  if ('filter' in ctx) ctx.filter = 'none'
  const vignette = ctx.createRadialGradient(pad + pw / 2, pad + ph * 0.45, pw * 0.4, pad + pw / 2, pad + ph * 0.45, pw * 0.95)
  vignette.addColorStop(0, 'rgba(60, 40, 20, 0)')
  vignette.addColorStop(1, 'rgba(60, 40, 20, 0.3)')
  ctx.fillStyle = vignette
  ctx.fillRect(pad, pad, pw, ph)
  ctx.restore()
  const y2 = text(ctx, art.caption, w / 2, ph + pad + 55, 32, { font: HAND, color: '#3b3a36', width: w - 40 })
  text(ctx, art.sub, w / 2, y2 + 2, 22, { font: HAND, color: '#8a8270' })
  ctx.restore()
}

/** A rubber stamp, tilted. */
function stamp(ctx: Ctx, lines: string[], cx: number, cy: number, round: boolean, color: string) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(-0.24)
  ctx.strokeStyle = color
  ctx.fillStyle = 'rgba(255, 250, 235, 0.55)'
  ctx.lineWidth = 7
  ctx.beginPath()
  if (round) ctx.arc(0, 0, 112, 0, Math.PI * 2)
  else ctx.roundRect(-170, -75, 340, 150, 20)
  ctx.fill()
  ctx.stroke()
  if (round) {
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(0, 0, 98, 0, Math.PI * 2)
    ctx.stroke()
  }
  const sizes = round ? [26, 40, 24] : [44, 28]
  let y = round ? -24 : -8
  lines.forEach((line, i) => {
    // A long city name gets smaller, so it stays inside the ring.
    ctx.font = `900 ${sizes[i]}px ${FONT}`
    const size = round ? Math.min(sizes[i], sizes[i] * 165 / ctx.measureText(line).width) : sizes[i]
    y = text(ctx, line, 0, y, size, { weight: 900, color, lineHeight: sizes[i] * 1.18 }) + (round ? 6 : 0)
  })
  ctx.restore()
}

const date = (d: Date) => `${String(d.getDate()).padStart(2, '0')}·${String(d.getMonth() + 1).padStart(2, '0')}·${String(d.getFullYear()).slice(2)}`

/** A postage stamp: cream paper with a perforated edge around the picture. */
function postageStamp(ctx: Ctx, img: HTMLImageElement, x: number, y: number, size: number, tilt: number) {
  const holes = 17
  const step = size / holes
  const paper = document.createElement('canvas')
  paper.width = paper.height = size
  const c = paper.getContext('2d')
  if (!c) return
  c.fillStyle = '#fffaf0'
  c.fillRect(0, 0, size, size)
  c.globalCompositeOperation = 'destination-out'
  for (let i = 0; i <= holes; i++) {
    for (const [hx, hy] of [[i * step, 0], [i * step, size], [0, i * step], [size, i * step]]) {
      c.beginPath(); c.arc(hx, hy, step * 0.3, 0, Math.PI * 2); c.fill()
    }
  }
  c.globalCompositeOperation = 'source-over'
  const pad = Math.round(step * 1.1)
  fill(c, img, pad, pad, size - pad * 2, size - pad * 2)
  ctx.save()
  ctx.translate(x + size / 2, y + size / 2)
  ctx.rotate(tilt)
  shadow(ctx, true)
  ctx.drawImage(paper, -size / 2, -size / 2)
  ctx.restore()
}

/** A text on the blank sign of a picture, centered and as big as it fits (the present's sign is SIGN in pictures.ts). */
function signText(ctx: Ctx, value: string, x: number, y: number, size: number, tilt: number, sign = SIGN) {
  const w = size * (sign.right - sign.left - 0.06)
  const h = size * (sign.bottom - sign.top - 0.03)
  let font = 58
  let lines: string[] = []
  for (; font >= 18; font -= 2) {
    ctx.font = `800 ${font}px ${FONT}`
    lines = wrap(ctx, value, w)
    if (lines.length * font * 1.08 <= h && lines.every((l) => ctx.measureText(l).width <= w)) break
  }
  ctx.save()
  ctx.translate(x + size / 2, y + size / 2)
  ctx.rotate(tilt)
  ctx.fillStyle = '#4a2f17'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const middle = size * ((sign.top + sign.bottom) / 2 - 0.5)
  lines.forEach((line, i) => ctx.fillText(line, 0, middle + (i - (lines.length - 1) / 2) * font * 1.08, w))
  ctx.restore()
}

function draw(ctx: Ctx, card: ShareCard, art: ShareArt, p: Pictures) {
  switch (art.kind) {
    case 'postcard': {
      shadow(ctx, true)
      ctx.fillStyle = '#fff'
      ctx.beginPath(); ctx.roundRect(70, 120, 940, 700, 30); ctx.fill()
      shadow(ctx, false)
      fill(ctx, p[art.picture], 70, 120, 940, 700, 30)
      stamp(ctx, [art.city.toUpperCase(), date(art.date), `CIDADE ${art.number}/80`], 860, 270, true, 'rgba(120, 30, 30, 0.8)')
      if (art.boss) {
        circle(ctx, p[art.boss.picture], 225, 790, 125)
        text(ctx, '🏆', 330, 900, 80)
      }
      let y = text(ctx, art.boss ? `Venci ${art.boss.name.split(',')[0]}!` : card.title, 400, 900, 62, { weight: 800, align: 'left', width: 610 })
      y = text(ctx, card.title, 400, y + 6, 34, { color: MUTED, align: 'left', width: 610 })
      circle(ctx, p[art.traveler.face], 444, y + 50, 40)
      text(ctx, names(art.traveler), 500, y + 62, 30, { weight: 700, align: 'left', width: 520 })
      break
    }
    case 'stamp': {
      postageStamp(ctx, p[art.picture], 210, 130, 660, -0.03)
      stamp(ctx, art.master ? ['MESTRE', date(art.date), 'APROVADO 🥇'] : ['MINI CHEFÃO', date(art.date), 'VENCIDO 🥇'], 850, 250, true, 'rgba(29, 59, 111, 0.85)')
      if (art.boss) circle(ctx, p[art.boss.picture], 225, 800, 125)
      let y = text(ctx, art.boss ? `${art.master ? 'Fui aprovado por' : 'Venci'} ${art.boss.name.split(',')[0]}!` : card.title, 400, 900, 62, { weight: 800, align: 'left', width: 610 })
      y = text(ctx, card.title, 400, y + 6, 34, { color: MUTED, align: 'left', width: 610 })
      circle(ctx, p[art.traveler.face], 444, y + 50, 40)
      text(ctx, names(art.traveler), 500, y + 62, 30, { weight: 700, align: 'left', width: 520 })
      break
    }
    case 'trailBoss': {
      shadow(ctx, true)
      ctx.fillStyle = '#fff'
      ctx.beginPath(); ctx.roundRect(170, 120, 740, 740, 30); ctx.fill()
      shadow(ctx, false)
      fill(ctx, p[art.picture], 170, 120, 740, 740, 30)
      let y = text(ctx, card.eyebrow.toUpperCase(), W / 2, 930, 32, { weight: 700, color: GREEN })
      y = text(ctx, card.title, W / 2, y + 32, 64, { weight: 800, width: 940 })
      y = text(ctx, card.lines[0], W / 2, y + 6, 40, { width: 900 })
      text(ctx, card.lines[1], W / 2, y + 6, 34, { color: MUTED })
      break
    }
    case 'conquest': {
      const [x, y0, size, tilt] = [170, 125, 740, -0.03]
      postageStamp(ctx, p[art.picture], x, y0, size, tilt)
      // The picture sits inside the paper's edge (the same inset as in postageStamp).
      const edge = Math.round(size / 17 * 1.1)
      if (art.sign) signText(ctx, art.sign, x + edge, y0 + edge, size - edge * 2, tilt)
      // The rubber stamp keeps away from the sign, which is at the bottom.
      stamp(ctx, [art.mark, date(art.date), 'WORDTRIP'], 880, art.sign ? 235 : 790, true, 'rgba(120, 30, 30, 0.85)')
      let y = text(ctx, card.eyebrow.toUpperCase(), W / 2, 945, 32, { weight: 700, color: GREEN })
      y = text(ctx, card.title, W / 2, y + 32, 64, { weight: 800, width: 940 })
      text(ctx, card.lines.join(' '), W / 2, y + 6, 36, { color: MUTED, width: 900 })
      break
    }
    case 'license': {
      ctx.save()
      shadow(ctx, true)
      const g = ctx.createLinearGradient(90, 170, 990, 790)
      g.addColorStop(0, '#d9f2e6'); g.addColorStop(1, '#b8e3d3')
      ctx.fillStyle = g
      ctx.beginPath(); ctx.roundRect(90, 170, 900, 620, 34); ctx.fill()
      shadow(ctx, false)
      ctx.beginPath(); ctx.roundRect(90, 170, 900, 620, 34); ctx.clip()
      ctx.fillStyle = GREEN
      ctx.fillRect(90, 170, 900, 140)
      ctx.restore()
      text(ctx, '🪪 CARTEIRA DE MOTORISTA', 130, 258, 38, { weight: 800, color: '#fff', align: 'left' })
      text(ctx, 'WORDTRIP', 950, 256, 28, { weight: 800, color: '#cdeee5', align: 'right' })
      ctx.save()
      ctx.fillStyle = '#fff'
      ctx.beginPath(); ctx.roundRect(124, 350, 292, 352, 22); ctx.fill()
      ctx.restore()
      fill(ctx, p[art.traveler.face], 130, 356, 280, 340, 18)
      const rows: [string, string][] = [['NOME', art.traveler.name], ['VEÍCULO', `Motorhome ${art.traveler.motorhome}`], ['DESTINO', `${COURSE.destination} ${COURSE.destinationIcon}`], ['EMISSÃO', art.date.toLocaleDateString('pt-BR')]]
      rows.forEach(([label, value], i) => {
        text(ctx, label, 460, 380 + i * 92, 24, { color: '#3f6b62', align: 'left', weight: 600 })
        text(ctx, value, 460, 418 + i * 92, i === 0 ? 44 : 32, { weight: 800, align: 'left', width: 500 })
      })
      const y = text(ctx, card.title, W / 2, 920, 66, { weight: 800 })
      card.lines.reduce((top, line) => text(ctx, line, W / 2, top, 36, { color: MUTED, width: 880 }), y + 10)
      break
    }
    case 'leg': {
      shadow(ctx, true)
      ctx.fillStyle = '#fff'
      ctx.beginPath(); ctx.roundRect(70, 120, 940, 820, 30); ctx.fill()
      shadow(ctx, false)
      fill(ctx, p[art.map], 70, 120, 940, 820, 30, 0.35)
      stamp(ctx, ['🛂 ADUANA', `APROVADO · ${art.cefr}`], 800, 790, false, '#8a6508')
      const y = text(ctx, card.title, W / 2, 1035, 58, { weight: 800, width: 940 })
      text(ctx, card.lines.join(' '), W / 2, y + 4, 32, { color: MUTED, width: 900 })
      break
    }
    case 'week': {
      polaroid(ctx, p, art.scene, art.traveler, 250, 140, 580, `Semana em ${art.city}`, -0.035)
      const stats = card.stats ?? []
      stats.forEach((s, i) => {
        const x = 90 + i * 230
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.roundRect(x, 1015, 210, 170, 24); ctx.fill()
        text(ctx, s.value, x + 105, 1090, s.value.length > 5 ? 44 : 54, { weight: 800, color: GREEN })
        text(ctx, s.label, x + 105, 1135, 24, { color: MUTED, width: 190, lineHeight: 28 })
      })
      break
    }
    case 'duel': case 'result': {
      fill(ctx, p[cover], 0, 0, W, H)
      const veil = ctx.createLinearGradient(0, 0, 0, H)
      veil.addColorStop(0, 'rgba(251, 245, 233, 0.2)'); veil.addColorStop(0.55, 'rgba(251, 245, 233, 0.95)')
      ctx.fillStyle = veil
      ctx.fillRect(0, 0, W, H)
      if (art.kind === 'duel') {
        circle(ctx, p[art.traveler.face], 290, 470, 165)
        circle(ctx, null, 790, 470, 165, '?')
        text(ctx, '⚔️', W / 2, 510, 110)
        let y = text(ctx, card.title, W / 2, 840, 66, { weight: 800, width: 940 })
        y = text(ctx, card.lines[0] ?? '', W / 2, y + 6, 36, { color: MUTED, width: 900 })
        ctx.fillStyle = GREEN
        ctx.beginPath(); ctx.roundRect(W / 2 - 230, y + 20, 460, 66, 33); ctx.fill()
        text(ctx, 'Abra o link e responda', W / 2, y + 65, 30, { weight: 700, color: '#fff' })
      } else {
        const won = art.mine > art.theirs
        const tie = art.mine === art.theirs
        circle(ctx, p[art.traveler.face], 320, 520, won || tie ? 165 : 130)
        circle(ctx, null, 780, 520, !won || tie ? 150 : 120, art.them.slice(0, 1).toUpperCase())
        if (!tie) text(ctx, '🏆', won ? 320 : 780, 320, 90)
        text(ctx, art.traveler.name, 320, 750, 42, { weight: 800 })
        text(ctx, art.them, 780, 750, 42, { weight: 800 })
        text(ctx, `${art.mine} × ${art.theirs}`, W / 2, 960, 120, { weight: 800 })
        text(ctx, card.lines[0] ?? '', W / 2, 1040, 38, { color: MUTED, width: 900 })
      }
      break
    }
    case 'invite': {
      polaroid(ctx, p, art.scene, art.traveler, 270, 125, 540, names(art.traveler), 0.035)
      const y = text(ctx, `Vem viajar comigo até ${COURSE.destination}!`, W / 2, 1000, 56, { weight: 800, width: 960 })
      text(ctx, `Aprendendo ${COURSE.name} palavra por palavra.`, W / 2, y + 4, 34, { color: MUTED })
      break
    }
    case 'album': {
      albumPhoto(ctx, p, art, 225, 115, 630, -0.03)
      break
    }
    case 'deck': {
      const [x, y0, size] = [150, 115, 780]
      shadow(ctx, true)
      ctx.fillStyle = '#fff'
      ctx.beginPath(); ctx.roundRect(x, y0, size, size, 34); ctx.fill()
      shadow(ctx, false)
      fill(ctx, p[art.cover], x, y0, size, size, 34)
      // The same place as .deck-art-sign, in index.css.
      signText(ctx, art.name, x, y0, size, 0, { left: art.signSide / 100, right: 1 - art.signSide / 100, top: 0.835, bottom: 0.945 })
      let y = text(ctx, card.title, W / 2, 985, 62, { weight: 800, width: 940 })
      y = text(ctx, card.lines[0], W / 2, y + 6, 42, { weight: 700, color: GREEN })
      text(ctx, card.lines[1], W / 2, y + 8, 34, { color: MUTED, width: 900 })
      break
    }
    case 'caravan': {
      shadow(ctx, true)
      ctx.fillStyle = '#fff'
      ctx.beginPath(); ctx.roundRect(70, 120, 940, 520, 30); ctx.fill()
      shadow(ctx, false)
      fill(ctx, p[art.cover], 70, 120, 940, 520, 30)
      circle(ctx, p[art.traveler.face], 480, 660, 115)
      circle(ctx, null, 610, 660, 115, '+')
      const y = text(ctx, 'Entra na minha caravana 🚌', W / 2, 900, 62, { weight: 800, width: 960 })
      text(ctx, 'Uma meta por semana, duelos e a viagem juntos. Toque no link para entrar.', W / 2, y + 6, 34, { color: MUTED, width: 880 })
      break
    }
  }
}

/** The illustrated picture of a card that has `art`. */
export async function drawArt(card: ShareCard & { art: ShareArt }): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  const sources = [...new Set([VEHICLE_ICON, ...picturesOf(card.art)])]
  const loaded = await Promise.all(sources.map(load))
  const p: Pictures = Object.fromEntries(sources.map((s, i) => [s, loaded[i]]))
  ctx.fillStyle = CREAM
  ctx.fillRect(0, 0, W, H)
  draw(ctx, card, card.art, p)
  header(ctx, p[VEHICLE_ICON])
  footer(ctx)
  return canvas
}
