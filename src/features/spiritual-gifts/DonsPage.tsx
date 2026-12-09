import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gifts, notThey, growth } from './data/dons'
import SubNav from '../../shared/components/SubNav'
import { useActiveSection } from '../../shared/hooks/useActiveSection'
import { scrollToId } from '../../shared/utils/scroll'

const topics = [{ id: 'dons-sete', label: 'Os sete dons' }, { id: 'dons-nao-sao', label: 'O que não são' }, { id: 'dons-relacao', label: 'Batismo e Confirmação' }, { id: 'dons-crescer', label: 'Como crescer' }]

/** Página "Os Sete Dons do Espírito Santo": grade de dons + painel de detalhe animado. */
export default function DonsPage() {
  const [id, setId] = useState(gifts[0].id)
  const gift = gifts.find((g) => g.id === id)!
  const active = useActiveSection(topics.map((t) => t.id))
  return (
    <>
    <SubNav items={topics} activeId={active} onSelect={scrollToId} />
    <main className="page">
      <header className="page__head">
        <h1>Os Sete Dons do Espírito Santo</h1>
        <p className="hero__sub">Fundamentos bíblicos, significado teológico e vida cristã</p>
        <p className="lead">Os dons são disposições sobrenaturais permanentes que tornam o cristão dócil às inspirações do Espírito (CIC 1830). São sete: sabedoria, entendimento, conselho, fortaleza, ciência, piedade e temor de Deus (CIC 1831). Pertencem em plenitude a Cristo, o rebento de Jessé (Is 11,1–3), e aperfeiçoam as virtudes de quem os recebe.</p>
      </header>

      <div id="dons-sete" className="gifts" role="tablist" aria-label="Dons do Espírito Santo">
        {gifts.map((g, i) => (
          <button key={g.id} role="tab" aria-selected={g.id === id} className={`gift${g.id === id ? ' is-on' : ''}`} onClick={() => setId(g.id)}>
            <span aria-hidden>{g.icon}</span><small>{i + 1}</small>{g.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.article key={gift.id} className="detail" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <h2>{gift.name}</h2>
          <p>{gift.summary}</p>
          <h3>Exemplo prático</h3><p>{gift.example}</p>
          <h3>Bíblia e Catecismo</h3><p>{gift.bible}. {gift.cic}.</p>
          <h3>Tradição dos santos</h3><p>{gift.saints}</p>
        </motion.article>
      </AnimatePresence>

      <section id="dons-nao-sao" className="block">
        <h2>O que os dons não são</h2>
        <p>Não tornam a pessoa infalível: o discernimento continua necessário. Também não são idênticos a:</p>
        <div className="grid2">{notThey.map(([t, d]) => <div key={t} className="mini"><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section id="dons-relacao" className="block">
        <h2>Relação entre os dons, Batismo e Confirmação</h2>
        <p>Não são sete poderes independentes nem uma escala de importância: formam um conjunto harmonioso. Gregório Magno propõe uma ascensão espiritual do temor à sabedoria, interpretação espiritual, não etapas cronológicas obrigatórias. Os dons pertencem à vida sobrenatural recebida no Batismo e fortalecida na Confirmação (CIC 1266; 1302–1303), sem garantir maturidade automática.</p>
      </section>

      <section id="dons-crescer" className="block">
        <h2>Como crescer na docilidade ao Espírito</h2>
        <ul>{growth.map((g) => <li key={g}>{g}</li>)}</ul>
        <p className="note">A santidade não consiste em exibir dons, mas em deixar que o Espírito transforme a vida e a conduza ao amor.</p>
      </section>
    </main>
    </>
  )
}
