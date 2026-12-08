import { motion } from 'framer-motion'
import type { Concept } from '../data/concepts'

interface Props { concept: Concept; active: boolean; onSelect: (id: string) => void }

/** Cartão do diagrama: surge na rolagem e recebe brilho dourado quando selecionado. */
export default function ConceptCard({ concept, active, onSelect }: Props) {
  return (
    <motion.button
      className={`card${active ? ' card--active' : ''}`}
      onClick={() => onSelect(concept.id)}
      aria-pressed={active}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
    >
      <span className="card__icon" aria-hidden>{concept.icon}</span>
      <span className="card__title">{concept.title}</span>
      <em className="card__sub">{concept.subtitle}</em>
      <span className="card__text">{concept.summary}</span>
    </motion.button>
  )
}
