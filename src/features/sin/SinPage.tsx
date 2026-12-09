import { useState } from 'react'
import { motion } from 'framer-motion'
import SubNav from '../../shared/components/SubNav'
import { capitalSins, churchPrecepts, commandments, confessionSteps, mortalConditions } from './data/sin'

type Tab = 'natureza' | 'mandamentos' | 'capitais'
const tabs: [Tab, string][] = [['natureza', 'O que é pecado'], ['mandamentos', 'Os Mandamentos'], ['capitais', 'Os Sete Capitais']]

/** Página "O Pecado": natureza, mortal x venial, mandamentos e pecados capitais. */
export default function SinPage() {
  const [tab, setTab] = useState<Tab>('natureza')
  return (
    <>
    <SubNav items={tabs.map(([id, label]) => ({ id, label }))} activeId={tab} onSelect={(id) => { setTab(id as Tab); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
    <main className="page">
      <header className="page__head">
        <h1>O Pecado</h1>
        <p className="hero__sub">Desordem do amor, e não mera infração de regras</p>
      </header>

      <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        {tab === 'natureza' && (<>
          <section className="block">
            <h2>O que é pecado</h2>
            <p>Pecar é agir, desejar ou omitir algo contrário à razão, à verdade e à lei de Deus, com responsabilidade moral. Não é só um erro ou uma regra descumprida: é ferida na relação com Deus, com o próximo, consigo e com a criação. Segundo Santo Agostinho, o mal é privação de um bem devido, e o pecado é sua forma moral. O pecado original é uma condição herdada; os pecados pessoais dependem dos atos e das circunstâncias de cada um (CIC 1846–1876).</p>
          </section>
          <section className="block">
            <h2>Pecado mortal e pecado venial</h2>
            <div className="grid2">
              <div className="mini mini--dark"><h3>Mortal</h3><p>Destrói a caridade no coração. Exige <strong>simultaneamente</strong> três condições (CIC 1857–1859):</p>
                <ol>{mortalConditions.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ol></div>
              <div className="mini"><h3>Venial</h3><p>Fere a caridade, mas não rompe completamente a aliança com Deus nem destrói a vida da graça da mesma maneira.</p>
                <p className="note">Responsabilidade pode ser diminuída por medo, coação, imaturidade, hábito, perturbações psíquicas (CIC 1735). Avalia-se objeto, intenção e circunstâncias (CIC 1750–1756).</p></div>
            </div>
            <p className="note">Dois erros a evitar: tratar toda falha como igualmente grave, ou minimizar escolhas graves. Se, depois de examinar a consciência, houver dúvida, o Manual recomenda confessar mesmo assim.</p>
          </section>
          <section className="block">
            <h2>A confissão: cinco passos</h2>
            <ol className="steps">{confessionSteps.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol>
            <p className="note">O sacerdote está obrigado ao sigilo sacramental. A conversão não é desespero nem obsessão em classificar os outros: é voltar-se a Deus confiando na graça.</p>
          </section>
        </>)}

        {tab === 'mandamentos' && (
          <section className="block">
            <h2>Os pecados à luz dos Mandamentos</h2>
            <p className="note">Resumo do exame de consciência do Manual de Confissão, material devocional. A doutrina oficial está no Catecismo; um ato só é pecado mortal se houver matéria grave, plena advertência e pleno consentimento.</p>
            {commandments.map((c) => (
              <details key={c.id} className="acc"><summary>{c.title}</summary><p><em>{c.essence}</em></p><ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul></details>
            ))}
            <details className="acc"><summary>Os cinco Mandamentos da Igreja</summary><ol>{churchPrecepts.map((i) => <li key={i}>{i}</li>)}</ol></details>
          </section>
        )}

        {tab === 'capitais' && (
          <section className="block">
            <h2>Os sete pecados capitais</h2>
            <p>"Capital" vem de <em>caput</em> (cabeça): são vícios-raiz que geram outros pecados, e não necessariamente "os piores" (Tomás de Aquino, STh I-II, q. 84; CIC 1865–1866). Um mesmo ato pode nascer de mais de uma raiz: as associações abaixo explicam, não classificam automaticamente.</p>
            {capitalSins.map((s) => (
              <details key={s.id} className="acc"><summary>{s.name} <small>→ {s.virtue}</small></summary>
                <p>{s.core}</p><h4>Atos associados</h4><ul>{s.acts.map((a) => <li key={a}>{a}</li>)}</ul>
                <p><strong>Distinção:</strong> {s.distinction}</p><p><strong>Caminho:</strong> {s.path}</p><small>{s.bible} · {s.cic}</small></details>
            ))}
            <p className="note">Perguntas para o exame: que bem eu buscava de modo desordenado? Quem foi prejudicado? Que virtude preciso cultivar? Há algo a reparar?</p>
          </section>
        )}
      </motion.div>
    </main>
    </>
  )
}
