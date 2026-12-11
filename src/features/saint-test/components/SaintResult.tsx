import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SubNav from '../../../shared/components/SubNav'
import { useActiveSection } from '../../../shared/hooks/useActiveSection'
import { scrollToId } from '../../../shared/utils/scroll'
import { attentionPoints, compute, composeRoles, describePos, headline, matchSaints, saintById, type Answers, type Match, type Pick } from '../utils/affinity'
import { AXES, MATCH_DIMS, TRAITS, dimById } from '../data/dimensions'
import { SAINTS, type Saint } from '../../saints/data/saints'

const NOTICE = 'Este teste é uma ferramenta de autoconhecimento inspirada em vidas e trajetórias da espiritualidade católica. Ele identifica tendências autorrelatadas e afinidades interpretativas; não mede santidade, graça, virtudes sobrenaturais, vocação ou condição psicológica. O status eclesial é uma informação independente e não altera a pontuação. Os resultados são sugestões de reflexão, não rótulos definitivos nem orientação espiritual individual.'
const TOPICS = [{ id: 'res-topo', label: 'Resultado' }, { id: 'res-porque', label: 'Por que esta afinidade' }, { id: 'res-ranking', label: '10 mais próximos' }, { id: 'res-dims', label: 'Eixos e dimensões' }, { id: 'res-atencao', label: 'Pontos de atenção' }, { id: 'res-limites', label: 'Limites e método' }]
const LEVEL_TXT = { 'sem dados': 'sem dados', limitada: 'evidência limitada', moderada: 'evidência moderada', consistente: 'mais consistente' } as const
const UNC = { 'sem dados': 50, limitada: 22, moderada: 12, consistente: 6 } as const
const COMPARABLE_SAINT_COUNT = SAINTS.filter((saint) => MATCH_DIMS.filter((id) => saint.est[id]).length >= 3).length

const fallbackPortrait = (name: string) => {
  const initials = name.replace(/^(Santo|Santa|São|Sã|Venerável|Serva de Deus|Servo de Deus)\s+/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 640"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#514332"/><stop offset="1" stop-color="#171512"/></linearGradient></defs><rect width="480" height="640" fill="url(#g)"/><circle cx="240" cy="250" r="128" fill="none" stroke="#b99859" stroke-opacity=".55" stroke-width="3"/><text x="240" y="278" text-anchor="middle" fill="#f3e9d1" font-family="Georgia,serif" font-size="82">${initials}</text><path d="M72 480h336" stroke="#b99859" stroke-opacity=".55"/><text x="240" y="530" text-anchor="middle" fill="#e7d9b6" font-family="Georgia,serif" font-size="24">Imagem não disponível</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const Img = ({ s, className }: { s: Saint; className?: string }) => <img className={className} src={`/images/santos/${s.image ?? `${s.id}.jpg`}`} alt={s.name} loading="lazy" style={{ objectPosition: s.pos }} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackPortrait(s.name) }} />

/** Contagem animada do índice (respeita prefers-reduced-motion). */
function useCountUp(to: number) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf = 0; const t0 = performance.now()
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1000); setV(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return v
}

function AxisBar({ id, score, level, saintScore }: { id: string; score: number; level: keyof typeof UNC; saintScore?: number }) {
  const d = dimById(id), pos = ((score + 1) / 2) * 100, unc = UNC[level]
  const saintPos = saintScore == null ? undefined : ((saintScore + 1) / 2) * 100
  return (
    <div className="ax" title={`${d.name}: você — ${describePos(id, score)} · ${LEVEL_TXT[level]}${saintScore == null ? ' · perfil do santo sem avaliação neste eixo' : ` · santo — ${describePos(id, saintScore)}`}`}>
      <span className={score < -0.1 ? 'is-on' : ''}>{d.a}</span>
      <div className="ax__track" role="img" aria-label={`${d.name}: você, ${describePos(id, score)}${saintScore == null ? '; perfil do santo não avaliado' : `; santo, ${describePos(id, saintScore)}`}`}>
        <i className="ax__unc" style={{ left: `${Math.max(0, pos - unc / 2)}%`, width: `${Math.min(100, unc)}%` }} />
        <i className="ax__mid" />
        <motion.b className="ax__fill" initial={{ width: 0 }} animate={{ width: `${Math.abs(pos - 50)}%` }} style={{ left: pos < 50 ? `${pos}%` : '50%' }} transition={{ duration: 0.9 }} />
        <motion.u className="ax__dot" initial={{ left: '50%' }} animate={{ left: `${pos}%` }} transition={{ duration: 0.9 }} />
        {saintPos != null && <i className="ax__saint-dot" style={{ left: `${saintPos}%` }} aria-hidden="true" />}
      </div>
      <span className={score > 0.1 ? 'is-on' : ''}>{d.b}</span>
    </div>
  )
}

function SaintDetail({ saint, match, role, why }: { saint: Saint; match?: Match; role: string; why?: string }) {
  return (
    <motion.article key={saint.id} className="sd" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <header className="sd__head">
        <Img s={saint} className="sd__img" />
        <div><p className="res__role">{role}</p><h3>{saint.name}</h3><p className="sd__dates">{saint.dates} · {saint.tag}</p><p className="sd__status">Status eclesial: {saint.ecclesialStatus ?? 'Santo(a) canonizado(a)'}{saint.statusVerified && <> · verificado em {saint.statusVerified}</>}</p>{match?.index != null && <p className="sd__idx">Índice de afinidade: <strong>{match.index}</strong></p>}</div>
      </header>
      {why && <p className="sd__why">{why}</p>}
      {!!match?.reasons.length && (<><h4>Onde suas respostas e o perfil documentado convergem</h4>
        <ul className="sd__reasons">{match.reasons.map((r) => <li key={r.dim}><strong>{dimById(r.dim).name}</strong><span>Suas respostas: {r.you}</span><span>Perfil do santo: {r.saint}</span></li>)}</ul></>)}
      <h4>Vida</h4><p>{saint.life}</p>
      <h4>Como se relacionava com Deus</h4><p>{saint.god}</p>
      <p className="sd__trait"><em>Traço espiritual de referência:</em> {saint.trait}</p>
      <h4>Evidências documentadas</h4>
      <div className="sd__table">{saint.evid.map(([d, f, b]) => <div key={d}><strong>{d}</strong><small>{f}</small><span>{b}</span></div>)}</div>
      <p className="note">A passagem das evidências para as dimensões do teste é interpretação editorial; não é diagnóstico nem fato histórico incontroverso. Dimensões sem fonte suficiente ficam como “não avaliadas”.</p>
      <h4>Limites desta comparação</h4><p>{saint.limits}</p>
      <div className="sd__ask"><small>Pergunta de reflexão</small><p>{saint.growth}</p></div>
      <p className="note">Fontes para verificação do perfil: {saint.sources}</p>
      {saint.statusSource && <p className="note">Fonte para o status eclesial (verificado em {saint.statusVerified}): {saint.statusSource}</p>}
    </motion.article>
  )
}

export default function SaintResult({ answers, onRestart }: { answers: Answers; onRestart: () => void }) {
  const profile = useMemo(() => compute(answers), [answers])
  const matches = useMemo(() => matchSaints(profile), [profile])
  const roles = useMemo(() => composeRoles(profile, matches), [profile, matches])
  const topTen = roles.ranking.slice(0, 10)
  const active = useActiveSection(TOPICS.map((t) => t.id))
  const [sel, setSel] = useState<{ id: string; role: string; why?: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const P = roles.principal
  const idx = useCountUp(P?.match.index ?? 0)
  const attention = attentionPoints(profile)
  const empty = [...AXES, ...TRAITS].filter((d) => profile[d.id].n === 0).map((d) => d.name)
  const heads = headline(profile)

  const picks: { key: string; label: string; pick: Pick | null }[] = [{ key: 'principal', label: 'Referência principal', pick: roles.principal }, { key: 'complement', label: 'Referência complementar', pick: roles.complement }, { key: 'growth', label: 'Referência de crescimento', pick: roles.growth }]
  const current = sel ?? (P ? { id: P.match.saint.id, role: 'Referência principal', why: P.why } : null)
  const currentMatch = current ? matches.find((m) => m.saint.id === current.id) : undefined
  const choose = (id: string, role: string, why?: string) => { setSel({ id, role, why }); scrollToId('res-porque') }

  const copy = async () => {
    const t = `Teste de afinidade com santos (Teologia Católica)\nPrincipal: ${P?.match.saint.name} (${P?.match.index})\nComplementar: ${roles.complement?.match.saint.name} (${roles.complement?.match.index})\nCrescimento: ${roles.growth?.match.saint.name}\nÍndices internos e relativos; não medem santidade nem semelhança real.`
    try { await navigator.clipboard.writeText(t); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* sem permissão */ }
  }

  if (!P) return (<main className="page res"><h1>Resultado inconclusivo</h1><p>Não houve respostas suficientes para comparar seu perfil com segurança. Tente novamente respondendo mais perguntas, sem usar “não sei” em excesso.</p><button className="btn" onClick={onRestart}>Refazer o teste</button></main>)

  return (
    <>
      <SubNav items={TOPICS} activeId={active} onSelect={scrollToId} />
      <main className="page res">
        <section id="res-topo">
          <p className="tp__kicker">Seu resultado sugere afinidade com</p>
          <p className="lead res__sum">{heads.length ? <>As respostas indicam tendências como <strong>{heads.join(' · ')}</strong>. Estas são afinidades interpretativas, não um rótulo sobre quem você é.</> : 'Seu perfil aparece equilibrado na maioria das dimensões; por isso, as afinidades se distribuem entre vários santos.'}</p>
          <div className="res__grid">
            <motion.article className="rcard" initial={{ opacity: 0, y: 30, rotate: -1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.7 }} whileHover={{ rotate: -0.8, scale: 1.01 }}>
              <Img s={P.match.saint} />
              <div className="rcard__shade" />
              <div className="rcard__info">
                <strong className="rcard__idx">{idx}</strong><small>ÍNDICE DE AFINIDADE</small>
                <span className="res__role">REFERÊNCIA PRINCIPAL</span>
                <h2>{P.match.saint.name}</h2><p>{P.match.saint.tag}</p><em>{P.match.saint.dates}</em><small className="eccl-status">{P.match.saint.ecclesialStatus ?? 'Santo(a) canonizado(a)'}</small>
              </div>
            </motion.article>

            <aside className="rpanel raxes"><h3>Seus 8 eixos</h3>{AXES.map((a) => <AxisBar key={a.id} id={a.id} score={profile[a.id].score} level={profile[a.id].level} saintScore={P.match.saint.est[a.id]?.[0]} />)}<p className="ax__legend"><span><i className="ax__legend-user" /> Você</span><span><i className="ax__legend-saint" /> {P.match.saint.name}</span></p><p className="note">A faixa clara indica a incerteza da sua estimativa; eixos sem evidência suficiente para o perfil do santo não recebem marcação.</p></aside>

            <aside className="rpanel rother"><h3>Outras referências</h3>
              {picks.slice(1).map((x) => x.pick && (
                <button key={x.key} className="ro" onClick={() => choose(x.pick!.match.saint.id, x.label, x.pick!.why)}>
                  <Img s={x.pick.match.saint} /><span><small>{x.label}</small>{x.pick.match.saint.name}</span><b>{x.pick.match.index}</b>
                </button>))}
              {roles.ranking.filter((m) => ![P, roles.complement, roles.growth].some((p) => p?.match.saint.id === m.saint.id)).slice(0, 2).map((m) => (
                <button key={m.saint.id} className="ro ro--soft" onClick={() => choose(m.saint.id, 'Também próximo no ranking')}><Img s={m.saint} /><span><small>Também próximo</small>{m.saint.name}</span><b>{m.index}</b></button>))}
            </aside>

            <aside className="rpanel rattn"><h3>Reflexão e atenção</h3>
              <p className="rattn__q"><small>Para refletir</small>{P.match.saint.growth}</p>
              {roles.growth && <p className="rattn__q"><small>Com {roles.growth.match.saint.name}</small>{roles.growth.match.saint.growth}</p>}
              <button className="btn btn--sm" onClick={() => scrollToId('res-atencao')}>Ver pontos de atenção →</button>
            </aside>
          </div>
        </section>

        <section id="res-porque" className="block">
          <h2>Por que esta afinidade</h2>
          <div className="gifts" role="tablist">
            {picks.map((x) => x.pick && <button key={x.key} role="tab" aria-selected={current?.id === x.pick.match.saint.id} className={`gift${current?.id === x.pick.match.saint.id ? ' is-on' : ''}`} onClick={() => setSel({ id: x.pick!.match.saint.id, role: x.label, why: x.pick!.why })}>{x.label}</button>)}
          </div>
          {current && <SaintDetail saint={saintById(current.id)} match={currentMatch} role={current.role} why={current.why} />}
        </section>

        <section id="res-ranking" className="block">
          <h2>As 10 figuras com maior afinidade</h2>
          <p className="note">O catálogo tem {SAINTS.length} pessoas da espiritualidade católica; {COMPARABLE_SAINT_COUNT} têm estimativas editoriais em pelo menos três dimensões e podem entrar no comparador. Os 400 registros catalográficos novos ainda não recebem pontuação, para não inventar perfis sem evidências individuais. O índice é interno e relativo; não é probabilidade nem porcentagem de semelhança real. O status eclesial aparece separado e não altera o resultado. Clique em um nome para conhecer o perfil.</p>
          <p className="note">Perfis com menos de três dimensões comparáveis ficam fora do ranking, para evitar estimativas baseadas em evidência insuficiente.</p>
          <div className="rank">
            {topTen.map((m, i) => (
              <button key={m.saint.id} className="rank__row" onClick={() => choose(m.saint.id, 'Perfil do santo')}>
                <Img s={m.saint} /><span className="rank__n">{i + 1}</span><span className="rank__name">{m.saint.name}<small>{m.used} dimensões comparáveis · {m.saint.ecclesialStatus ?? 'Santo(a) canonizado(a)'}</small></span>
                <i><motion.b initial={{ width: 0 }} whileInView={{ width: `${m.index}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.05 }} /></i><strong>{m.index}</strong>
              </button>))}
          </div>
        </section>

        <section id="res-dims" className="block">
          <h2>Eixos e dimensões independentes</h2>
          <div className="grid2">
            <div><h3>Eixos bipolares</h3>{AXES.map((a) => <div key={a.id} className="dimrow"><strong>{a.name}</strong><AxisBar id={a.id} score={profile[a.id].score} level={profile[a.id].level} /><small>{LEVEL_TXT[profile[a.id].level]} · {profile[a.id].n} itens</small></div>)}</div>
            <div><h3>Dimensões independentes</h3>{TRAITS.map((t) => { const v = Math.round((profile[t.id].score + 1) * 50); return (
              <div key={t.id} className="dimrow" title={t.def}><strong>{t.name}</strong><div className="bar"><motion.b initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} /></div><small>{profile[t.id].n ? `${v}/100 · ${LEVEL_TXT[profile[t.id].level]}` : 'sem dados'}</small></div>) })}
              <p className="note">Pontuação baixa numa capacidade não é defeito moral: indica apenas menor ênfase relatada.</p></div>
          </div>
          {!!empty.length && <p className="note">Dimensões sem respostas válidas (inconclusivas): {empty.join(', ')}.</p>}
        </section>

        <section id="res-atencao" className="block">
          <h2>Possíveis pontos de atenção</h2>
          {attention.length ? <div className="grid2">{attention.map((a) => <div key={a.id} className="mini"><h3>{a.name} <small>({a.level === 'alta' ? 'tendência mais marcada' : 'tendência moderada'})</small></h3><p>{a.def}</p><p><em>Uma prática possível:</em> {a.tip}</p></div>)}</div>
            : <p>Suas respostas não destacaram pontos de atenção relevantes. Isso não significa ausência de dificuldades: é apenas o que este instrumento conseguiu observar.</p>}
          <p className="note">São pistas autorrelatadas para reflexão, nunca diagnóstico de vício ou julgamento da alma. Uma mesma característica pode ser bem ou mal usada conforme a intenção, a prudência e as circunstâncias.</p>
        </section>

        <section id="res-limites" className="block">
          <h2>Limites e método</h2>
          <blockquote className="tp__epi" style={{ fontSize: '1.05rem' }}>{NOTICE}</blockquote>
          <details className="acc"><summary>Como o índice é calculado</summary>
            <p>Cada resposta soma pesos fixos e versionados às dimensões (instrumento v1.0, piloto). Eixos variam de −1 (polo A) a +1 (polo B); as demais dimensões são exibidas de 0 a 100. A afinidade com cada santo é uma distância ponderada entre seu perfil e o perfil do santo, calculada só nas dimensões em que há resposta sua e avaliação suficiente do santo; avaliações de menor evidência pesam menos, e dimensões não avaliadas são ignoradas, nunca tratadas como zero. Perfis com pouca base comparável sofrem um pequeno desconto. Os três papéis são escolhidos separadamente: principal (maior afinidade global), complementar (facetas marcantes que o principal não cobre) e crescimento (santo com evidência forte numa dimensão em que você pontua menos ou ligada a um ponto de atenção).</p>
            <p>Os perfis pontuados são <strong>estimativas editoriais</strong>, em fase de protótipo, ainda sem revisão por especialistas. O catálogo tem 500 entradas, mas as 400 figuras adicionadas nesta etapa permanecem fora da pontuação até que haja documentação biográfica suficiente para avaliar cada uma. A base pontuada ainda tem forte presença de religiosos e escritores, o que pode influenciar os resultados. Os pesos das perguntas são hipóteses de projeto: o teste ainda não tem validação psicométrica.</p></details>
          <div className="res__actions"><button className="btn" onClick={onRestart}>Refazer o teste</button><button className="btn btn--ghost" onClick={copy}>{copied ? 'Copiado!' : 'Copiar resumo'}</button></div>
        </section>
      </main>
    </>
  )
}
