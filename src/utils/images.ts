import type { Sweet } from '../data'

const bg = 'FF4D8D'
const fg = 'FFFFFF'

const escapeXml = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

const wrapLines = (text: string, max = 28) => {
  const words = text.trim().split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current: string[] = []

  for (const w of words) {
    const next = [...current, w].join(' ')
    if (next.length > max && current.length) {
      lines.push(current.join(' '))
      current = [w]
    } else {
      current.push(w)
    }
  }
  if (current.length) lines.push(current.join(' '))
  return lines.slice(0, 4)
}

export const placeholderImageUrl = (
  text: string,
  size: { w: number; h: number } = { w: 1200, h: 800 },
) => {
  const lines = wrapLines(text)

  const fontSize = Math.max(22, Math.min(44, Math.round(size.w / 24)))
  const lineHeight = Math.round(fontSize * 1.15)
  const totalTextHeight = lines.length * lineHeight
  const startY = Math.round(size.h / 2 - totalTextHeight / 2 + fontSize)

  const tspans = lines
    .map((line, i) => {
      const y = startY + i * lineHeight
      return `<tspan x="50%" y="${y}">${escapeXml(line)}</tspan>`
    })
    .join('')

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size.w}" height="${size.h}" viewBox="0 0 ${size.w} ${size.h}">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#${bg}" stop-opacity="1"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="${Math.round(size.w * 0.18)}" cy="${Math.round(size.h * 0.25)}" r="${Math.round(size.w * 0.09)}" fill="#FFFFFF" fill-opacity="0.10"/>
  <circle cx="${Math.round(size.w * 0.82)}" cy="${Math.round(size.h * 0.72)}" r="${Math.round(size.w * 0.12)}" fill="#FFFFFF" fill-opacity="0.08"/>
  <text x="50%" text-anchor="middle" font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial" font-weight="800" font-size="${fontSize}" fill="#${fg}">
    ${tspans}
  </text>
</svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const sweetFallbackImageUrl = (sweet: Pick<Sweet, 'name' | 'category'>) => {
  return placeholderImageUrl(`CandyBIte | ${sweet.category} | ${sweet.name}`)
}
