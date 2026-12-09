import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SubNav from '../../../shared/components/SubNav'
import SaintResult from '../components/SaintResult'
import { useActiveSection } from '../../../shared/hooks/useActiveSection'
import { scrollToId } from '../../../shared/utils/scroll'
import { CORE, ITEMS, MAX_ADAPTIVE, SCALES, itemById } from '../data/questions'
import { SAINTS } from '../../saints/data/saints'
import { SKIP, compute, hashStr, nextAdaptive, shuffled, type Answers } from '../utils/affinity'

const KEY = 'saintTest:v1'
interface Saved { seed: number; seq: string[]; answers: Answers; pos: number; done: boolean }
type Phase = 'intro' | 'quiz' | 'interlude' | 'result'

const load = (): Saved | null => { try { const s = localStorage.getItem(KEY); return s ? (JSON.parse(s) as Saved) : null } catch { return null } }
const KICKER = { l: 'Quanto você concorda com a frase?', f: 'Com que frequência isso acontece?', e: 'Qual o grau de facilidade?', s: 'O que você provavelmente faria?' }
const INTRO_TOPICS = [{ id: 'teste-topo', label: 'Teste de afinidade' }, { id: 'teste-como', label: 'Como funciona' }, { id: 'teste-limites', label: 'Privacidade e limites' }, { id: 'teste-comecar', label: 'Começar' }]
const NOTICE = 'Este teste é uma ferramenta de autoconhecimento inspirada em vidas e trajetórias da espiritualidade católica. Ele identifica tendências autorrelatadas e afinidades interpretativas; não mede santidade, graça, virtudes sobrenaturais, vocação ou condição psicológica. O status eclesial de cada pessoa é informativo e não entra no cálculo de afinidade.'

/** Página do teste: introdução com consentimento → perguntas (núcleo + bloco adaptativo) → resultado. */
export default function SaintTestPage() {
  const [saved, setSaved] = useState<Saved | null>(load)
  const [phase, setPhase] = useState<Phase>('intro')
  const [seed, setSeed] = useState(1)
  const [seq, setSeq] = useState<string[]>([])
  const [answers, setAnswers] = useState<Answers>({})
  const [pos, setPos] = useState(0)
  const [consent, setConsent] = useState(false)
  const active = useActiveSection(INTRO_TOPICS.map((t) => t.id))

  // Salva o andamento a cada mudança (somente neste navegador)
  useEffect(() => {
    if (phase === 'intro' || !seq.length) return
    const s: Saved = { seed, seq, answers, pos, done: phase === 'result' }
    try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* ignora */ }
    setSaved(s)
  }, [phase, seq, answers, pos, seed])

  const start = () => { const sd = (Date.now() % 2147483647) | 1; setSeed(sd); setSeq(shuffled(CORE.map((i) => i.id), sd)); setAnswers({}); setPos(0); setPhase('quiz'); window.scrollTo(0, 0) }
  const resume = () => { if (!saved) return; setSeed(saved.seed); setSeq(saved.seq); setAnswers(saved.answers); setPos(saved.pos); setPhase(saved.done ? 'result' : 'quiz'); window.scrollTo(0, 0) }
  const wipe = () => { try { localStorage.removeItem(KEY) } catch { /* ignora */ } setSaved(null) }
  const restart = () => { wipe(); setPhase('intro'); setConsent(false); window.scrollTo(0, 0) }

  const itemId = seq[pos]
  const item = itemId ? itemById(itemId) : null
  const perm = useMemo(() => (item?.opts ? shuffled(item.opts.map((_, i) => i), seed + hashStr(item.id)) : []), [item?.id, seed])

  const answer = (value: number) => {
    if (!item) return
    let nextSeq = seq, nextAns = { ...answers }
    // Mudar uma resposta do núcleo invalida o bloco adaptativo já escolhido (ele depende das respostas)
    if (pos < CORE.length && answers[item.id] !== undefined && answers[item.id] !== value && seq.length > CORE.length) {
      seq.slice(CORE.length).forEach((id) => delete nextAns[id]); nextSeq = seq.slice(0, CORE.length)
    }
    nextAns[item.id] = value
    setAnswers(nextAns)
    if (pos + 1 < nextSeq.length) { setSeq(nextSeq); setPos(pos + 1); return }
    const adaptiveDone = nextSeq.length - CORE.length
    const nx = adaptiveDone < MAX_ADAPTIVE ? nextAdaptive(compute(nextAns), nextAns) : null
    if (nx) { setSeq([...nextSeq, nx.id]); setPos(pos + 1); if (adaptiveDone === 0) setPhase('interlude') } else { setSeq(nextSeq); setPhase('result') }
  }
  const back = () => { if (pos > 0) setPos(pos - 1) }

  useEffect(() => {
    if (phase !== 'quiz' || !item) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea')) return
      const n = Number(e.key), count = item.k === 's' ? item.opts!.length : 5
      if (n >= 1 && n <= count) answer(item.k === 's' ? perm[n - 1] : n)
      else if (e.key === 'n' || e.key === 'N') answer(SKIP)
      else if (e.key === 'Backspace' || e.key === 'ArrowLeft') back()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (phase === 'result') return <SaintResult answers={answers} onRestart={restart} />

  if (phase === 'interlude') return (
    <main className="page tq"><motion.div className="tq__card tq__inter" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <p className="tp__kicker">Núcleo concluído</p><h2>Mais algumas perguntas</h2>
      <p>Para esclarecer os pontos em que seu perfil ainda está pouco definido, vamos fazer até {MAX_ADAPTIVE} perguntas adicionais. Elas são escolhidas pelas suas respostas anteriores, mas nunca para conduzir você a um santo específico.</p>
      <button className="btn" onClick={() => setPhase('quiz')}>Continuar</button></motion.div></main>
  )

  if (phase === 'quiz' && item) {
    const inCore = pos < CORE.length
    const total = CORE.length + MAX_ADAPTIVE
    const val = answers[item.id]
    const labels = item.k === 's' ? perm.map((i) => item.opts![i].t) : SCALES[item.k]
    return (
      <main className="page tq">
        <div className="tq__top">
          <span>{inCore ? `Pergunta ${pos + 1} de ${CORE.length}` : `Aprofundamento ${pos - CORE.length + 1} de até ${MAX_ADAPTIVE}`}</span>
          <span className="tq__phase">{inCore ? 'Núcleo comum' : 'Bloco adaptativo'}</span>
        </div>
        <div className="tq__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((pos / total) * 100)}><motion.b animate={{ width: `${(pos / total) * 100}%` }} /></div>
        <AnimatePresence mode="wait">
          <motion.div key={item.id} className="tq__card" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
            <p className="tp__kicker">{KICKER[item.k]}</p>
            <h2 className="tq__q">{item.q}</h2>
            {item.k === 's' ? (
              <div className="tq__opts">{perm.map((oi, n) => <button key={oi} className={val === oi ? 'is-on' : ''} onClick={() => answer(oi)}><kbd>{n + 1}</kbd>{item.opts![oi].t}</button>)}</div>
            ) : (
              <div className="tq__scale" role="radiogroup" aria-label="Escala de resposta">{labels.map((l, i) => <button key={l} role="radio" aria-checked={val === i + 1} className={val === i + 1 ? 'is-on' : ''} onClick={() => answer(i + 1)}><kbd>{i + 1}</kbd><span>{l}</span></button>)}</div>
            )}
            <button className={`tq__skip${val === SKIP ? ' is-on' : ''}`} onClick={() => answer(SKIP)}>Não sei / não se aplica <kbd>N</kbd></button>
          </motion.div>
        </AnimatePresence>
        <div className="tq__foot"><button onClick={back} disabled={pos === 0}>← Voltar</button><button onClick={() => { setPhase('intro') }}>Sair (seu progresso fica salvo)</button></div>
        <p className="note tq__hint">Responda pelo que costuma acontecer de fato, não pelo que gostaria de ser. Atalhos: teclas 1–5, N e ←.</p>
      </main>
    )
  }

  // ─── Introdução ───
  const progress = saved && !saved.done ? saved.pos + 1 : 0
  return (
    <>
      <SubNav items={INTRO_TOPICS} activeId={active} onSelect={scrollToId} />
      <main className="page tint">
        <header id="teste-topo" className="page__head">
          <p className="tp__kicker">Teste de afinidade</p>
          <h1>Com quais figuras da espiritualidade católica você tem afinidade?</h1>
          <p className="hero__sub">Uma reflexão sobre tendências, capacidades e dificuldades, à luz da vida de {SAINTS.length} pessoas</p>
          <p className="lead">Este não é um teste para descobrir “qual santo você é”. Ele compara suas respostas com aspectos documentados de pessoas em diferentes etapas de reconhecimento eclesial. O status aparece junto ao nome no resultado, sempre separado da afinidade.</p>
        </header>

        <section id="teste-como" className="block">
          <h2>Como funciona</h2>
          <ol className="steps">
            <li><strong>1. Núcleo comum · {CORE.length} perguntas</strong><span>Todos respondem as mesmas perguntas, sobre preferências, comportamentos, facilidades e situações do dia a dia (cerca de 8 a 10 minutos). Nenhuma menciona santos nem tem uma resposta “mais virtuosa”.</span></li>
            <li><strong>2. Aprofundamento · até {MAX_ADAPTIVE} perguntas</strong><span>Com base nas suas respostas, o teste escolhe perguntas extras para esclarecer pontos pouco definidos ou contraditórios.</span></li>
            <li><strong>3. Resultado com três referências</strong><span>Uma referência principal, uma complementar e uma de crescimento, com gráficos, evidências históricas, pontos de atenção e perguntas de reflexão.</span></li>
          </ol>
          <p className="note">{ITEMS.length} perguntas no banco · instrumento v1.0 (protótipo) · {SAINTS.length} figuras cadastradas. A base pode crescer sem mudar o questionário.</p>
        </section>

        <section id="teste-limites" className="block">
          <h2>Privacidade e limites</h2>
          <blockquote className="tp__epi" style={{ fontSize: '1.05rem' }}>{NOTICE}</blockquote>
          <ul>
            <li><strong>Privacidade:</strong> suas respostas ficam apenas neste navegador (armazenamento local) para você poder continuar depois. Nada é enviado a servidores, e você pode apagá-las a qualquer momento.</li>
            <li><strong>Uso previsto:</strong> educativo, espiritual e reflexivo. Não serve para diagnóstico psicológico, seleção profissional, definição de vocação ou julgamento moral.</li>
            <li><strong>Status eclesial:</strong> Santo(a), Beato(a), Venerável e Servo(a) de Deus são categorias de reconhecimento da Igreja, não níveis de personalidade nem bônus no cálculo.</li>
            <li><strong>Honestidade do método:</strong> os perfis são interpretações editoriais em fase de protótipo, e as pontuações são índices internos, não probabilidades científicas.</li>
          </ul>
        </section>

        <section id="teste-comecar" className="block tint__start">
          <h2>Começar</h2>
          <label className="tint__consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> Li e entendi o aviso acima e quero fazer o teste.</label>
          <div className="res__actions">
            <button className="btn" disabled={!consent} onClick={start}>Começar o teste</button>
            {saved && !saved.done && <button className="btn btn--ghost" onClick={resume}>Continuar (pergunta {progress})</button>}
            {saved?.done && <button className="btn btn--ghost" onClick={resume}>Ver meu último resultado</button>}
            {saved && <button className="btn btn--ghost" onClick={wipe}>Apagar respostas salvas</button>}
          </div>
        </section>
      </main>
    </>
  )
}
