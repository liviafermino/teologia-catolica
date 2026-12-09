import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { concepts, type Concept } from '../data/concepts'

interface Props { concept: Concept | null; onClose: () => void; onSelect: (id: string) => void }

/** Painel lateral com a estrutura editorial: definição, explicação, Bíblia, CIC, relações e implicações. */
export default function DetailPanel({ concept, onClose, onSelect }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {concept && (
        <>
          <motion.div className="backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="panel" role="dialog" aria-modal="true" aria-label={concept.title}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.4 }}>
            <button className="panel__close" onClick={onClose} aria-label="Fechar">×</button>
            <p className="tag">{concept.status}</p>
            <h2>{concept.title}</h2>
            <em>{concept.subtitle}</em>
            <h3>Definição</h3><p>{concept.definition}</p>
            <h3>Aprofundamento</h3>
            {concept.explanation.map((p) => <p key={p}>{p}</p>)}
            <h3>Fundamento bíblico</h3>
            <ul>{concept.bible.map((b) => <li key={b}>{b}</li>)}</ul>
            <h3>Catecismo</h3><p>{concept.cic}</p>
            <h3>Implicações</h3><p>{concept.implications}</p>
            {concept.thinkers && <><h3>Santos e teólogos</h3><p>{concept.thinkers.join(' · ')}</p></>}
            <h3>Relaciona-se com</h3>
            <div className="chips">
              {concept.related.map((id) => {
                const r = concepts.find((c) => c.id === id)!
                return <button key={id} className="chip" onClick={() => onSelect(id)}>{r.title}</button>
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
