import { Fragment, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import SubNav from '../../../shared/components/SubNav'

export interface Block { t: 'p' | 'li'; x: string }
export interface TreatiseSection { title: string | null; b: Block[] }
export interface Chapter { id: string; num: number | null; title: string; sections: TreatiseSection[]; gloss?: { t: string; d: string }[] }
export interface Part { title: string; chapters: number[] }
export interface Treatise { key: string; chapters: Chapter[]; parts: Part[] }
export interface TreatiseMeta { kicker: string; title: string; subtitle: string; epigraph?: string; intro: string }

const NOTE = 'Texto de estudo e meditação, não documento oficial do Magistério. Para citações exatas e numeração, consulte as edições oficiais.'
const WORDS_PER_MIN = 200

const words = (c: Chapter) => c.sections.reduce((n, s) => n + s.b.reduce((m, b) => m + b.x.split(/\s+/).length, 0), 0) + (c.gloss?.length ?? 0) * 15
const minutes = (c: Chapter) => Math.max(1, Math.round(words(c) / WORDS_PER_MIN))
const plain = (c: Chapter) => (c.title + ' ' + c.sections.map((s) => (s.title ?? '') + ' ' + s.b.map((b) => b.x).join(' ')).join(' ') + ' ' + (c.gloss ?? []).map((g) => g.t + ' ' + g.d).join(' ')).toLowerCase()

/** Realça no texto as ocorrências do termo buscado. */
function mark(text: string, q: string) {
  if (q.length < 3) return text
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'))
  return parts.map((p, i) => (p.toLowerCase() === q.toLowerCase() ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))
}

/** Marcação de capítulos lidos e último capítulo aberto, guardados no navegador (falha silenciosa se indisponível). */
function useStored<T>(key: string, initial: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => { try { const s = localStorage.getItem(key); return s ? (JSON.parse(s) as T) : initial } catch { return initial } })
  return [v, (n) => { setV(n); try { localStorage.setItem(key, JSON.stringify(n)) } catch { /* ignora */ } }]
}

/** Seção recolhível. `force` permite "expandir/recolher tudo" a partir do capítulo. */
function Accordion({ title, defaultOpen, force, children, id }: { title: string; defaultOpen: boolean; force: { open: boolean; n: number }; children: React.ReactNode; id: string }) {
  const [open, setOpen] = useState(defaultOpen)
  useEffect(() => { if (force.n) setOpen(force.open) }, [force.n])
  return (
    <div id={id} className={`tacc${open ? ' is-open' : ''}`}>
      <button className="tacc__head" aria-expanded={open} onClick={() => setOpen(!open)}><span>{title}</span><i aria-hidden>{open ? '−' : '+'}</i></button>
      <AnimatePresence initial={false}>
        {open && <motion.div className="tacc__body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>{children}</motion.div>}
      </AnimatePresence>
    </div>
  )
}

function Blocks({ blocks, q }: { blocks: Block[]; q: string }) {
  const out: JSX.Element[] = []
  let items: string[] = []
  const flush = (k: number) => { if (items.length) { out.push(<ul key={`u${k}`}>{items.map((x, i) => <li key={i}>{mark(x, q)}</li>)}</ul>); items = [] } }
  blocks.forEach((b, i) => {
    if (b.t === 'li') { items.push(b.x); return }
    flush(i)
    out.push(/^[«“]/.test(b.x) ? <blockquote key={i}>{mark(b.x, q)}</blockquote> : <p key={i}>{mark(b.x, q)}</p>)
  })
  flush(blocks.length)
  return <>{out}</>
}

function Glossary({ terms }: { terms: { t: string; d: string }[] }) {
  const [f, setF] = useState('')
  const list = terms.filter((g) => (g.t + g.d).toLowerCase().includes(f.toLowerCase()))
  return (
    <div className="gloss">
      <input type="search" placeholder={`Filtrar ${terms.length} termos…`} value={f} onChange={(e) => setF(e.target.value)} aria-label="Filtrar glossário" />
      <dl>{list.map((g) => <div key={g.t}><dt>{g.t}</dt><dd>{g.d}</dd></div>)}</dl>
      {!list.length && <p className="note">Nenhum termo encontrado.</p>}
    </div>
  )
}

export default function TreatisePage({ data, meta }: { data: Treatise; meta: TreatiseMeta }) {
  const { key, chapters, parts } = data
  const [view, setView] = useState<number | null>(null) // null = visão geral
  const [read, setRead] = useStored<number[]>(`read:${key}`, [])
  const [last, setLast] = useStored<number | null>(`last:${key}`, null)
  const [q, setQ] = useState('')
  const [force, setForce] = useState({ open: true, n: 0 })
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  const partOf = useMemo(() => { const m = new Map<number, string>(); parts.forEach((p) => p.chapters.forEach((i) => m.set(i, p.title))); return m }, [parts])
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (t.length < 3) return []
    return chapters.flatMap((c, i) => { const p = plain(c); const at = p.indexOf(t); return at < 0 ? [] : [{ i, n: p.split(t).length - 1, snip: p.slice(Math.max(0, at - 50), at + 90) }] })
  }, [q, chapters])

  const open = (i: number | null) => { setView(i); setForce({ open: true, n: 0 }); if (i !== null) setLast(i); document.getElementById('tp-top')?.scrollIntoView({ block: 'start' }) }
  const toggleRead = (i: number) => setRead(read.includes(i) ? read.filter((x) => x !== i) : [...read, i])
  const label = (c: Chapter) => `${c.num ? c.num + '. ' : ''}${c.title}`

  // Navegação por teclado entre capítulos (← →), exceto ao digitar em campos
  useEffect(() => {
    if (view === null) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea')) return
      if (e.key === 'ArrowRight' && view < chapters.length - 1) open(view + 1)
      if (e.key === 'ArrowLeft' && view > 0) open(view - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view])

  const items = [{ id: 'overview', label: 'Visão geral' }, ...chapters.map((c, i) => ({ id: `c${i}`, label: label(c) }))]
  const ch = view === null ? null : chapters[view]
  const pct = Math.round((read.length / chapters.length) * 100)

  return (
    <>
      <SubNav items={items} activeId={view === null ? 'overview' : `c${view}`} onSelect={(id) => open(id === 'overview' ? null : Number(id.slice(1)))} />
      {view !== null && <motion.div className="tp__progress" style={{ scaleX: bar }} />}
      <main className="page tp" id="tp-top">
        <AnimatePresence mode="wait">
          {view === null || ch === null ? (
            <motion.div key="overview" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <header className="page__head">
                <p className="tp__kicker">{meta.kicker}</p>
                <h1>{meta.title}</h1>
                <p className="hero__sub">{meta.subtitle}</p>
                {meta.epigraph && <blockquote className="tp__epi">{meta.epigraph}</blockquote>}
                <p className="lead">{meta.intro}</p>
                <p className="note">{NOTE}</p>
              </header>

              <div className="tp__stats">
                <div><strong>{chapters.length}</strong><span>capítulos</span></div>
                <div><strong>~{Math.round(chapters.reduce((n, c) => n + words(c), 0) / WORDS_PER_MIN / 60 * 10) / 10} h</strong><span>de leitura</span></div>
                <div className="tp__meter"><span>{read.length} de {chapters.length} lidos</span><i><b style={{ width: `${pct}%` }} /></i></div>
                {last !== null && <button className="btn" onClick={() => open(last)}>Continuar: {chapters[last].title.slice(0, 28)}{chapters[last].title.length > 28 ? '…' : ''}</button>}
              </div>

              <input className="tp__search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Buscar em todo o tratado (mín. 3 letras)…`} aria-label="Buscar no tratado" />
              {q.trim().length >= 3 ? (
                <section className="tp__results" aria-live="polite">
                  <p className="note">{hits.length ? `${hits.length} capítulos com “${q}”` : `Nada encontrado para “${q}”.`}</p>
                  {hits.map((h) => (
                    <button key={h.i} className="tp__hit" onClick={() => open(h.i)}>
                      <strong>{label(chapters[h.i])}</strong><small>{h.n} ocorrência{h.n > 1 ? 's' : ''}</small>
                      <span>…{mark(h.snip, q.trim())}…</span>
                    </button>
                  ))}
                </section>
              ) : parts.map((p) => (
                <section key={p.title} className="tp__part">
                  <h2>{p.title}</h2>
                  <div className="tp__cards">
                    {p.chapters.map((i, n) => (
                      <motion.button key={i} className={`tp__card${read.includes(i) ? ' is-read' : ''}`} onClick={() => open(i)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: n * 0.04 }} whileHover={{ y: -4 }}>
                        <span className="tp__num">{chapters[i].num ?? '✦'}</span>
                        <strong>{chapters[i].title}</strong>
                        <small>{chapters[i].gloss ? `${chapters[i].gloss!.length} termos` : `${chapters[i].sections.length} seç${chapters[i].sections.length > 1 ? 'ões' : 'ão'} · ${minutes(chapters[i])} min`}{read.includes(i) ? ' · ✓ lido' : ''}</small>
                      </motion.button>
                    ))}
                  </div>
                </section>
              ))}
            </motion.div>
          ) : (
            <motion.article key={`c${view}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <p className="tp__crumb"><button onClick={() => open(null)}>← Visão geral</button> · {partOf.get(view)} · {view + 1}/{chapters.length}</p>
              <h1 className="tp__title">{ch.num && <span className="chapter__num">{ch.num}</span>}{ch.title}</h1>
              <div className="tp__tools">
                <span className="note">{minutes(ch)} min de leitura</span>
                {ch.sections.length > 1 && <><button onClick={() => setForce({ open: true, n: force.n + 1 })}>Expandir tudo</button><button onClick={() => setForce({ open: false, n: force.n + 1 })}>Recolher tudo</button></>}
                <button className={read.includes(view) ? 'is-on' : ''} onClick={() => toggleRead(view)}>{read.includes(view) ? '✓ Lido' : 'Marcar como lido'}</button>
              </div>
              {ch.sections.filter((s) => s.title).length > 1 && (
                <div className="tp__chips" aria-label="Seções do capítulo">
                  {ch.sections.map((s, j) => s.title && <button key={j} onClick={() => { setForce({ open: true, n: 0 }); document.getElementById(`s${view}-${j}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{s.title.replace(/^\d+\.\d+\.?\s*/, '')}</button>)}
                </div>
              )}
              {ch.gloss && <Glossary terms={ch.gloss} />}
              {ch.sections.map((s, j) => s.title
                ? <Accordion key={j} id={`s${view}-${j}`} title={s.title} defaultOpen={j <= 1} force={force}><Blocks blocks={s.b} q={q.trim()} /></Accordion>
                : <div key={j} className="tp__lead"><Blocks blocks={s.b} q={q.trim()} /></div>)}
              <nav className="tp__pager" aria-label="Capítulos">
                {view > 0 ? <button onClick={() => open(view - 1)}><small>← Anterior</small>{label(chapters[view - 1])}</button> : <span />}
                {view < chapters.length - 1 ? <button onClick={() => { if (!read.includes(view)) toggleRead(view); open(view + 1) }}><small>Próximo →</small>{label(chapters[view + 1])}</button> : <button onClick={() => open(null)}><small>Fim</small>Voltar à visão geral</button>}
              </nav>
              <p className="note tp__hint">Dica: use as setas ← → do teclado para trocar de capítulo.</p>
            </motion.article>
          )}
        </AnimatePresence>
      </main>
    </>
  )
}
