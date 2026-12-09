import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { concepts, sacraments } from '../features/home/data/concepts'
import { thinkers, catechismRefs, bibleByTheme, officialLinks } from '../features/home/data/references'
import ConceptCard from '../features/home/components/ConceptCard'
import DetailPanel from '../features/home/components/DetailPanel'
import PillarsDiagram from '../features/home/components/PillarsDiagram'
import DonsPage from '../features/spiritual-gifts/DonsPage'
import SinPage from '../features/sin/SinPage'
import ChatWidget from '../features/chatbot/components/ChatWidget'
import SaintTestPage from '../features/saint-test/pages/SaintTestPage'
import SaintsPage from '../features/saints/pages/SaintsPage'
import { CristologiaPage, MariologiaPage, AngelologiaPage, EscatologiaPage } from '../features/treatises/pages/TreatisePages'
import SubNav from '../shared/components/SubNav'
import { useActiveSection } from '../shared/hooks/useActiveSection'
import { scrollToId } from '../shared/utils/scroll'

const chain = ['Deus','Criação','Homem','Pecado','Morte','Cristo e Redenção','Graça e Sacramentos','Igreja','Vida Cristã','Vida Eterna']
// Menu superior: leva APENAS a outras páginas. Os tópicos de cada página ficam na barra "Nesta página" (SubNav).
const pageLinks: [string, string][] = [['', 'Início'], ['dons', 'Dons do Espírito'], ['pecado', 'O Pecado'], ['cristologia', 'Cristologia'], ['mariologia', 'Mariologia'], ['angelologia', 'Angelologia e Demonologia'], ['escatologia', 'Escatologia'], ['santos', 'Santos'], ['teste', 'Teste dos Santos']]
const ROUTES: Record<string, () => JSX.Element> = { dons: DonsPage, pecado: SinPage, cristologia: CristologiaPage, mariologia: MariologiaPage, angelologia: AngelologiaPage, escatologia: EscatologiaPage, santos: () => <SaintsPage saintId={decodeURIComponent(window.location.hash.split('/')[2] ?? '')} />, teste: SaintTestPage }
const homeTopics = [{ id: 'pilares', label: 'Quatro Pilares' }, { id: 'diagrama', label: 'Grande Narrativa' }, { id: 'sacramentos', label: 'Sacramentos' }, { id: 'pensadores', label: 'Santos e Teólogos' }, { id: 'referencias', label: 'Referências' }]

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  // Roteamento simples por hash: "#/dons" e "#/pecado" são páginas; qualquer outro valor é a página inicial.
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const route = Object.keys(ROUTES).find((k) => hash.startsWith(`#/${k}`)) ?? 'home'
  const Page = ROUTES[route]
  const homeActive = useActiveSection(homeTopics.map((t) => t.id))
  useEffect(() => { window.scrollTo(0, 0) }, [route, hash])
  const selected = concepts.find((c) => c.id === selectedId) ?? null

  return (
    <>
      <header className="header">
        <a href="#/" className="brand">✝ <strong>Teologia Católica</strong><small>Conhecer · Amar · Viver</small></a>
        <nav aria-label="Páginas do site">{pageLinks.map(([k, label]) => <a key={k} href={`#/${k}`} aria-current={(k || 'home') === route ? 'page' : undefined}>{label}</a>)}</nav>
      </header>

      {route !== 'home' ? <Page /> : <><SubNav items={homeTopics} activeId={homeActive} onSelect={scrollToId} /><main id="topo">
        <section className="hero">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <h1>Deus, a Criação, o Pecado e a Salvação</h1>
            <p className="hero__sub">Uma jornada teológica pela fé católica</p>
            <button className="btn" onClick={() => scrollToId('diagrama')}>Explorar o diagrama</button>
          </motion.div>
          <ol className="chain" aria-label="Sequência de ideias">
            {chain.map((c, i) => <li key={c} style={{ animationDelay: `${i * 0.15}s` }}>{c}</li>)}
          </ol>
        </section>

        <section id="pilares" className="section pillars">
          <h2 className="section__title">Os Quatro Pilares</h2>
          <p className="section__lead">Clique em uma imagem para ver o pilar; clique nos números ao lado para abrir cada tema.</p>
          <PillarsDiagram />
        </section>

        <section id="diagrama" className="section">
          <h2 className="section__title">A grande narrativa da fé</h2>
          <p className="section__lead">Clique em um conceito para abrir a explicação completa. Setas indicam fundamento e consequência; ramificações indicam relações paralelas.</p>
          <div className="diagram">
            {concepts.map((c, i) => (
              <div className="diagram__row" key={c.id}>
                <ConceptCard concept={c} active={c.id === selectedId} onSelect={setSelectedId} />
                {i < concepts.length - 1 && <span className="arrow" aria-hidden>↓</span>}
              </div>
            ))}
          </div>
        </section>

        <section id="sacramentos" className="section">
          <h2 className="section__title">Os Sete Sacramentos</h2>
          <div className="sac">
            {sacraments.map((g) => (
              <motion.div key={g.group} className="sac__group" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h3>{g.group}</h3>
                {g.items.map(([name, text]) => <details key={name}><summary>{name}</summary><p>{text}</p></details>)}
              </motion.div>
            ))}
          </div>
          <p className="note">Os sacramentos não substituem fé, conversão e caridade, nem são mecanismos mágicos. (CIC 1113–1134; 1210–1666)</p>
        </section>

        <section id="pensadores" className="section">
          <h2 className="section__title">Santos e Teólogos</h2>
          <div className="think">
            {thinkers.map((t) => (
              <article key={t.name}><h3>{t.name}</h3><p>{t.contribution}</p><small>Leitura: {t.works}</small></article>
            ))}
          </div>
          <p className="note">Nem toda formulação de um santo tem o mesmo estatuto doutrinal: distinga opinião, escola teológica, ensino comum e definição do Magistério.</p>
        </section>

        <section id="referencias" className="section">
          <h2 className="section__title">Referências</h2>
          <div className="refs">
            <details className="acc" open><summary>Catecismo da Igreja Católica</summary><ul>{catechismRefs.map(([n, t]) => <li key={n}><strong>{n}</strong>: {t}</li>)}</ul></details>
            <details className="acc"><summary>Bíblia por tema</summary><ul>{bibleByTheme.map(([t, v]) => <li key={t}><strong>{t}</strong>: {v}</li>)}</ul></details>
            <details className="acc"><summary>Obras dos autores</summary><ul>{thinkers.map((t) => <li key={t.name}><strong>{t.name}</strong>: {t.works}</li>)}</ul></details>
            <details className="acc"><summary>Fontes oficiais (Vaticano)</summary><ul>{officialLinks.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul></details>
          </div>
        </section>
      </main></>}

      <footer className="footer">A Glória de Deus é o fim último de todas as coisas, e em Cristo encontramos a verdadeira vida.</footer>
      <DetailPanel concept={selected} onClose={() => setSelectedId(null)} onSelect={setSelectedId} />
      <ChatWidget />
    </>
  )
}
