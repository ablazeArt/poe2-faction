import {
  FACTION_PROFILES,
  type FactionId,
  type Language,
} from '../data/quizData'
import type { QuizScoreResult } from './quizLogic'

const FACTION_PALETTE: Record<
  FactionId,
  { accent: string; accentSoft: string; barStart: string; barEnd: string }
> = {
  karui: {
    accent: '#c94736',
    accentSoft: '#f0957f',
    barStart: '#9e2c1f',
    barEnd: '#489770',
  },
  ezomyte: {
    accent: '#7ea0b3',
    accentSoft: '#cde2ee',
    barStart: '#3e5663',
    barEnd: '#a7c4d4',
  },
  maraketh: {
    accent: '#d49635',
    accentSoft: '#f5d698',
    barStart: '#8c5a18',
    barEnd: '#f0cc80',
  },
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`))
    img.src = src
  })
}

function segmentText(text: string, lang: Language): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    try {
      const segmenter = new Intl.Segmenter(lang === 'th' ? 'th' : 'en', {
        granularity: 'word',
      })
      return Array.from(segmenter.segment(text), (s) => s.segment)
    } catch {
      // Fall through to character/space splitting
    }
  }
  return lang === 'th' ? Array.from(text) : text.split(/(\s+)/)
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lang: Language,
  maxLines = 4,
): string[] {
  const tokens = segmentText(text, lang)
  const lines: string[] = []
  let current = ''

  for (const token of tokens) {
    const candidate = current + token
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate
    } else {
      if (current.trim().length > 0) {
        lines.push(current.trimEnd())
      }
      current = token.trimStart()
      if (lines.length >= maxLines) break
    }
  }

  if (current.trim().length > 0 && lines.length < maxLines) {
    lines.push(current.trimEnd())
  }

  if (lines.length === maxLines && tokens.length > 0) {
    const joined = lines.join('')
    if (joined.length < text.trim().length) {
      let last = lines[maxLines - 1]
      while (last.length > 1 && ctx.measureText(`${last}...`).width > maxWidth) {
        last = last.slice(0, -1)
      }
      lines[maxLines - 1] = `${last}...`
    }
  }

  return lines
}

function traceChamferPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  chamfer: number,
): void {
  ctx.beginPath()
  ctx.moveTo(x + chamfer, y)
  ctx.lineTo(x + w - chamfer, y)
  ctx.lineTo(x + w, y + chamfer)
  ctx.lineTo(x + w, y + h - chamfer)
  ctx.lineTo(x + w - chamfer, y + h)
  ctx.lineTo(x + chamfer, y + h)
  ctx.lineTo(x, y + h - chamfer)
  ctx.lineTo(x, y + chamfer)
  ctx.closePath()
}

function drawDiamond(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke?: string,
): void {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(Math.PI / 4)
  ctx.fillStyle = fill
  ctx.fillRect(-size / 2, -size / 2, size, size)
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = 1.5
    ctx.strokeRect(-size / 2, -size / 2, size, size)
  }
  ctx.restore()
}

export async function generateVerdictCardBlob(
  result: QuizScoreResult,
  lang: Language,
): Promise<Blob> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready
  }

  const profile = FACTION_PROFILES[result.winner]
  const palette = FACTION_PALETTE[result.winner]

  const [logoImg, portraitImg] = await Promise.all([
    loadImage('/assets/conquerors-logo.png'),
    loadImage(`/assets/faction-${result.winner}.webp`),
  ])

  const W = 1200
  const H = 675
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable')
  }

  // 1. Deep obsidian base background + atmospheric radial vignette
  ctx.fillStyle = '#080706'
  ctx.fillRect(0, 0, W, H)

  const topGlow = ctx.createRadialGradient(W * 0.5, 0, 20, W * 0.5, 0, 560)
  topGlow.addColorStop(0, 'rgba(226, 184, 108, 0.16)')
  topGlow.addColorStop(1, 'rgba(8, 7, 6, 0)')
  ctx.fillStyle = topGlow
  ctx.fillRect(0, 0, W, H)

  // 2. Outer Chamfered Card Rim
  const pad = 28
  const cardW = W - pad * 2
  const cardH = H - pad * 2

  const rimGrad = ctx.createLinearGradient(pad, pad, W - pad, H - pad)
  rimGrad.addColorStop(0, '#f6e0ae')
  rimGrad.addColorStop(0.32, '#a68652')
  rimGrad.addColorStop(0.7, '#5c4a34')
  rimGrad.addColorStop(1, '#c4a066')

  traceChamferPath(ctx, pad, pad, cardW, cardH, 18)
  ctx.fillStyle = rimGrad
  ctx.fill()

  traceChamferPath(ctx, pad + 2, pad + 2, cardW - 4, cardH - 4, 17)
  const innerGrad = ctx.createLinearGradient(0, pad, 0, H - pad)
  innerGrad.addColorStop(0, '#16120e')
  innerGrad.addColorStop(1, '#0c0a08')
  ctx.fillStyle = innerGrad
  ctx.fill()

  // Subtle top-right compass watermark inside clipped card
  ctx.save()
  traceChamferPath(ctx, pad + 2, pad + 2, cardW - 4, cardH - 4, 17)
  ctx.clip()
  ctx.strokeStyle = 'rgba(230, 200, 138, 0.08)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.arc(W - 88, 92, 130, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(W - 88, 92, 86, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(W - 88, -50)
  ctx.lineTo(W - 88, 240)
  ctx.moveTo(W - 240, 92)
  ctx.lineTo(W + 60, 92)
  ctx.stroke()
  ctx.restore()

  // 3. Top Header Row: Official Conquerors Logo (right) + Eyebrow (left)
  const leftX = 72
  const topY = 66

  const logoH = 54
  const logoW = (logoImg.width / logoImg.height) * logoH
  ctx.drawImage(logoImg, W - pad - 44 - logoW, topY - 12, logoW, logoH)

  drawDiamond(ctx, leftX + 5, topY + 7, 7, 'transparent', '#e6c88a')
  ctx.font = '600 15px "Cinzel", "Noto Serif Thai", serif'
  ctx.fillStyle = '#d6bc8b'
  ctx.textBaseline = 'middle'
  const eyebrow =
    lang === 'th' ? 'คำตัดสินแห่งจิตวิญญาณ' : "THE SPIRIT'S VERDICT"
  ctx.fillText(eyebrow, leftX + 22, topY + 7)

  // 4. Left Column: Official Faction Stronghold Portrait inside chamfered bezel
  const portX = leftX
  const portY = 112
  const portW = 264
  const portH = 396

  const portRim = ctx.createLinearGradient(
    portX,
    portY,
    portX + portW,
    portY + portH,
  )
  portRim.addColorStop(0, palette.accentSoft)
  portRim.addColorStop(0.5, palette.accent)
  portRim.addColorStop(1, '#c9a563')

  traceChamferPath(ctx, portX, portY, portW, portH, 14)
  ctx.fillStyle = portRim
  ctx.fill()

  ctx.save()
  traceChamferPath(ctx, portX + 2.5, portY + 2.5, portW - 5, portH - 5, 12)
  ctx.clip()
  // Cover crop inside portrait frame
  const imgAspect = portraitImg.width / portraitImg.height
  const boxAspect = (portW - 5) / (portH - 5)
  let drawW = portW - 5
  let drawH = portH - 5
  let drawX = portX + 2.5
  let drawY = portY + 2.5
  if (imgAspect > boxAspect) {
    drawW = drawH * imgAspect
    drawX -= (drawW - (portW - 5)) / 2
  } else {
    drawH = drawW / imgAspect
  }
  ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH)

  const portScrim = ctx.createLinearGradient(0, portY + portH - 110, 0, portY + portH)
  portScrim.addColorStop(0, 'rgba(8, 7, 6, 0)')
  portScrim.addColorStop(1, 'rgba(8, 7, 6, 0.78)')
  ctx.fillStyle = portScrim
  ctx.fillRect(portX, portY, portW, portH)
  ctx.restore()

  // Stronghold caption tucked subtly at bottom of portrait
  ctx.font = '600 13px "Cinzel", "IBM Plex Sans Thai", sans-serif'
  ctx.fillStyle = '#e6d8c0'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(
    profile.stronghold[lang].toUpperCase(),
    portX + 18,
    portY + portH - 18,
  )

  // 5. Right Column: Faction Title, Motto, Traits, Alignment Bars, Rival Quote
  const colX = portX + portW + 46
  const colW = W - pad - 44 - colX

  ctx.font = '700 58px "Cinzel", Georgia, serif'
  ctx.fillStyle = '#f7eee0'
  ctx.textBaseline = 'top'
  ctx.fillText(profile.name[lang].toUpperCase(), colX, 110)

  ctx.font = '500 22px "IBM Plex Sans Thai", "Crimson Pro", sans-serif'
  ctx.fillStyle = '#e2cfb0'
  ctx.fillText(profile.title[lang], colX, 180)

  // Gold hairline + Motto + Gold hairline
  const dividerGrad = ctx.createLinearGradient(colX, 0, colX + colW, 0)
  dividerGrad.addColorStop(0, 'rgba(230, 200, 138, 0.75)')
  dividerGrad.addColorStop(0.75, 'rgba(139, 110, 66, 0.35)')
  dividerGrad.addColorStop(1, 'rgba(139, 110, 66, 0)')

  ctx.fillStyle = dividerGrad
  ctx.fillRect(colX, 222, colW, 1)

  ctx.font = 'italic 500 21px "Crimson Pro", "IBM Plex Sans Thai", serif'
  ctx.fillStyle = '#f2dba9'
  const mottoLines = wrapTextLines(ctx, profile.motto[lang], colW, lang, 2)
  let mottoY = 236
  for (const line of mottoLines) {
    ctx.fillText(line, colX, mottoY)
    mottoY += 28
  }

  const afterMottoY = mottoY + 8
  ctx.fillStyle = dividerGrad
  ctx.fillRect(colX, afterMottoY, colW, 1)

  // Carved Diamond Traits Row
  let traitX = colX
  const traitY = afterMottoY + 20
  ctx.font = '500 15px "IBM Plex Sans Thai", sans-serif'
  for (const trait of profile.traits) {
    const label = trait[lang]
    const itemWidth = 18 + ctx.measureText(label).width + 22
    if (traitX + itemWidth > colX + colW) break
    drawDiamond(ctx, traitX + 4, traitY + 9, 6, '#c9a563')
    ctx.fillStyle = '#d9c4a0'
    ctx.fillText(label, traitX + 16, traitY)
    traitX += itemWidth
  }

  // Soul Alignment Bars (ranked 1..3)
  const barsTopY = traitY + 42
  const barRowH = 44
  for (let i = 0; i < result.ranked.length; i++) {
    const item = result.ranked[i]
    const prof = FACTION_PROFILES[item.faction]
    const pal = FACTION_PALETTE[item.faction]
    const isWinner = item.faction === result.winner
    const rowY = barsTopY + i * barRowH

    ctx.font = `${isWinner ? '700' : '500'} 15px "Cinzel", "IBM Plex Sans Thai", sans-serif`
    ctx.fillStyle = isWinner ? '#f7eee0' : '#bdb09d'
    ctx.fillText(prof.name[lang].toUpperCase(), colX, rowY)

    ctx.textAlign = 'right'
    ctx.fillStyle = isWinner ? '#f2d394' : '#bdb09d'
    ctx.fillText(`${item.percentage}%`, colX + colW, rowY)
    ctx.textAlign = 'left'

    // Bar Track
    const trackY = rowY + 22
    const trackH = 8
    ctx.fillStyle = '#090706'
    ctx.fillRect(colX, trackY, colW, trackH)
    ctx.strokeStyle = '#4a3c2d'
    ctx.lineWidth = 1
    ctx.strokeRect(colX, trackY, colW, trackH)

    const fillW = Math.max((colW * Math.max(item.percentage, 3)) / 100, 12)
    const barGrad = ctx.createLinearGradient(colX, 0, colX + fillW, 0)
    barGrad.addColorStop(0, pal.barStart)
    barGrad.addColorStop(1, pal.barEnd)
    ctx.fillStyle = barGrad
    ctx.fillRect(colX, trackY, fillW, trackH)

    if (isWinner) {
      drawDiamond(ctx, colX + fillW, trackY + trackH / 2, 9, '#fff2cc', '#e6c072')
    }
  }

  // 6. Bottom Banner: Top Rival Chatter + Site Tag
  const footerY = 532
  traceChamferPath(ctx, leftX, footerY, W - leftX * 2, 84, 10)
  ctx.fillStyle = 'rgba(13, 11, 9, 0.92)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(115, 95, 70, 0.55)'
  ctx.lineWidth = 1
  ctx.stroke()

  const rivalItem = profile.rivalPropaganda[0]
  ctx.font = '600 13px "Cinzel", "IBM Plex Sans Thai", sans-serif'
  ctx.fillStyle = '#c9a563'
  ctx.fillText(rivalItem.speaker[lang].toUpperCase(), leftX + 22, footerY + 14)

  ctx.font = '400 16px "IBM Plex Sans Thai", "Crimson Pro", sans-serif'
  ctx.fillStyle = '#e3d9c9'
  const quoteLines = wrapTextLines(
    ctx,
    rivalItem.quote[lang],
    W - leftX * 2 - 44,
    lang,
    2,
  )
  let qY = footerY + 36
  for (const line of quoteLines) {
    ctx.fillText(line, leftX + 22, qY)
    qY += 22
  }

  // Subtle bottom metadata line
  ctx.font = '500 12px "Cinzel", sans-serif'
  ctx.fillStyle = '#8b7d6b'
  ctx.textAlign = 'right'
  ctx.fillText(
    'PATH OF EXILE 2 : CONQUERORS OF WRAECLAST',
    W - pad - 44,
    H - pad - 14,
  )
  ctx.textAlign = 'left'

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob)
        } else {
          reject(new Error('Failed to export PNG blob'))
        }
      },
      'image/png',
      1,
    )
  })
}
