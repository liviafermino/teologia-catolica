import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { pillars } from '../data/pillars'

/** Ângulo (graus, y para baixo) para onde cada leque de temas aponta: fora do centro, em direção ao canto. */
const FAN_ANGLE = [225, 315, 45, 135]
const R_IN = 62, R_OUT = 94, SPAN = 26, GAP = 3 // geometria do leque, em unidades do viewBox (-100..100)

const rad = (d: number) => (d * Math.PI) / 180
const pt = (r: number, a: number): [number, number] => [r * Math.cos(rad(a)), r * Math.sin(rad(a))]

/** Setor anular (um "gomo" do leque) entre os ângulos a0 e a1, mais a caixa que o envolve (para posicionar a imagem). */
function sector(a0: number, a1: number) {
  const [x1, y1] = pt(R_OUT, a0), [x2, y2] = pt(R_OUT, a1), [x3, y3] = pt(R_IN, a1), [x4, y4] = pt(R_IN, a0)
  const d = `M${x1},${y1} A${R_OUT},${R_OUT} 0 0 1 ${x2},${y2} L${x3},${y3} A${R_IN},${R_IN} 0 0 0 ${x4},${y4} Z`
  const pts = [R_IN, R_OUT].flatMap((r) => [a0, (a0 + a1) / 2, a1].map((a) => pt(r, a)))
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  return { d, x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }
}

export default function PillarsDiagram() {
  const [pillarIdx, setPillarIdx] = useState(0)
  const [themeIdx, setThemeIdx] = useState<number | null>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const pillar = pillars[pillarIdx]
  const theme = themeIdx === null ? null : pillar.themes[themeIdx]
  const mainImage = theme ? theme.image : pillar.image

  const selectPillar = (i: number) => { setPillarIdx(i); setThemeIdx(null) }
  const selectTheme = (p: number, t: number) => { setPillarIdx(p); setThemeIdx(t) }
  const onKey = (e: KeyboardEvent, fn: () => void) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn() } }

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 8, y: ((e.clientY - r.top) / r.height - 0.5) * -8 })
  }

  return (
    <div className="pd">
      <div className="pd__stage">
        <div className="pd__main" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{ transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}>
          <AnimatePresence mode="wait">
            <motion.img key={mainImage} src={mainImage} alt={theme ? theme.title : pillar.title}
              initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} />
          </AnimatePresence>
        </div>
        {['top', 'right', 'bottom', 'left'].map((s) => <span key={s} className={`pd__arrow pd__arrow--${s}`} aria-hidden>➤</span>)}

        {pillars.map((p, i) => (
          <div key={p.id} className={`pd__group pd__group--${i}${i === pillarIdx ? ' is-active' : ''}`}>
            <button className="pd__blob" onClick={() => selectPillar(i)} aria-pressed={i === pillarIdx} aria-label={`Mostrar ${p.title}`}>
              <img src={p.image} alt="" loading="lazy" />
            </button>

            {/* Leque de temas (desktop): cada gomo mostra a miniatura do tema */}
            <svg className="pd__fan" viewBox="-100 -100 200 200" aria-hidden={false}>
              {p.themes.map((t, j) => {
                const c = FAN_ANGLE[i] + (j - (p.themes.length - 1) / 2) * (SPAN + GAP)
                const s = sector(c - SPAN / 2, c + SPAN / 2)
                const id = `clip-${i}-${j}`
                const on = i === pillarIdx && j === themeIdx
                return (
                  <g key={t.id} className={`pd__seg${on ? ' is-on' : ''}`} role="button" tabIndex={0} aria-label={t.title} aria-pressed={on}
                    style={{ ['--dx' as string]: `${Math.cos(rad(c)) * 3}px`, ['--dy' as string]: `${Math.sin(rad(c)) * 3}px` }}
                    onClick={() => selectTheme(i, j)} onKeyDown={(e) => onKey(e, () => selectTheme(i, j))}>
                    <title>{t.title}</title>
                    <clipPath id={id}><path d={s.d} /></clipPath>
                    <path d={s.d} className="pd__seg-bg" />
                    <image href={t.image} x={s.x} y={s.y} width={s.w} height={s.h} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
                    <path d={s.d} className="pd__seg-veil" />
                    <path d={s.d} className="pd__seg-edge" />
                  </g>
                )
              })}
            </svg>

            {/* Miniaturas em linha (celular) */}
            <div className="pd__chips">
              {p.themes.map((t, j) => (
                <button key={t.id} className={i === pillarIdx && j === themeIdx ? 'is-on' : ''} onClick={() => selectTheme(i, j)} aria-label={t.title} title={t.title}>
                  <img src={t.image} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {pillars.map((p, i) => (
          <div key={p.id} className={`pd__text pd__text--${i}${i === pillarIdx ? ' is-active' : ''}`} aria-live={i === pillarIdx ? 'polite' : undefined}>
            <h3>{i === pillarIdx && theme ? theme.title : p.title}</h3>
            {i === pillarIdx ? (
              <motion.div key={theme?.id ?? 'intro'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <p>{theme ? theme.text : p.intro}</p>
                {theme ? <small>{theme.bible} · {theme.cic}</small> : <small>Escolha uma miniatura ao lado da imagem.</small>}
              </motion.div>
            ) : <small>Clique na imagem para abrir.</small>}
          </div>
        ))}
      </div>
    </div>
  )
}
