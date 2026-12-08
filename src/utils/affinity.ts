/**
 * Motor determinístico do teste: pontuação, cobertura, seleção adaptativa, correspondência com santos e papéis do resultado.
 * Nenhuma etapa usa IA generativa nem aleatoriedade: as mesmas respostas sempre geram os mesmos números (Especificação §13.3).
 */
import { ITEMS, POOL, itemById, type Item } from '../data/test/questions'
import { DIFFS, MATCH_DIMS, TRAITS, dimById } from '../data/test/dimensions'
import { SAINTS, saintById, type Conf, type Saint } from '../data/test/saints'

export type Answers = Record<string, number> // Likert/frequência/facilidade: 1..5 · situacional: índice da alternativa · -1 = "não sei / não se aplica"
export const SKIP = -1

export type Level = 'sem dados' | 'limitada' | 'moderada' | 'consistente'
export interface DimStat { id: string; n: number; score: number /* -1..+1 */; sd: number; level: Level }
export type Profile = Record<string, DimStat>

const level = (n: number, sd: number): Level => (n === 0 ? 'sem dados' : n < 2 ? 'limitada' : n >= 3 && sd < 0.6 ? 'consistente' : 'moderada')

/** Pontuação por dimensão = média ponderada dos valores normalizados; itens invertidos têm peso negativo (§7.2–7.4). */
export function compute(answers: Answers): Profile {
  const acc: Record<string, { v: number; w: number }[]> = {}
  for (const [id, a] of Object.entries(answers)) {
    const it = ITEMS.find((i) => i.id === id)
    if (!it || a === SKIP) continue
    let v: number
    if (it.k === 's') { const o = it.opts?.[a]; if (!o) continue; v = o.v } else v = ((a - 3) / 2) * Math.sign(it.w)
    ;(acc[it.dim] ??= []).push({ v, w: Math.abs(it.w) })
  }
  const profile: Profile = {}
  for (const id of [...MATCH_DIMS, ...DIFFS.map((d) => d.id)]) {
    const xs = acc[id] ?? []
    const W = xs.reduce((s, x) => s + x.w, 0)
    const score = W ? xs.reduce((s, x) => s + x.v * x.w, 0) / W : 0
    const sd = W ? Math.sqrt(xs.reduce((s, x) => s + x.w * (x.v - score) ** 2, 0) / W) : 0
    profile[id] = { id, n: xs.length, score, sd, level: level(xs.length, sd) }
  }
  return profile
}

/** Bloco adaptativo: escolhe a pergunta de reserva que mais ajuda a esclarecer dimensões pouco medidas, centrais ou inconsistentes (§8). */
export function nextAdaptive(profile: Profile, answers: Answers): Item | null {
  const need = (id: string) => {
    const s = profile[id]
    const isDiff = dimById(id).kind === 'diff'
    return isDiff ? (s.n < 2 ? 1.5 : 0.2) : (s.n < 3 ? 1.5 : 0) + (s.n < 2 ? 1 : 0) + (Math.abs(s.score) < 0.2 ? 1 : 0) + (s.sd > 0.6 ? 1.2 : 0)
  }
  let best: Item | null = null, bestU = 1.4
  for (const it of POOL) {
    if (it.id in answers) continue
    const u = need(it.dim)
    if (u > bestU) { best = it; bestU = u }
  }
  return best
}

// ─────────── Correspondência com santos ───────────
const CW: Record<Conf, number> = { h: 1, m: 0.65, l: 0.35 }
export interface Reason { dim: string; you: string; saint: string; closeness: number }
export interface Match { saint: Saint; index: number | null; used: number; reasons: Reason[] }

export function describePos(dim: string, v: number): string {
  const d = dimById(dim)
  if (d.kind === 'axis') return v <= -0.25 ? `inclinação ao polo ${d.a}` : v >= 0.25 ? `inclinação ao polo ${d.b}` : 'posição intermediária'
  return v >= 0.35 ? 'tendência alta' : v <= -0.35 ? 'tendência mais baixa' : 'tendência moderada'
}

export function matchSaints(profile: Profile): Match[] {
  return SAINTS.map((saint) => {
    let num = 0, den = 0, used = 0
    const reasons: Reason[] = []
    for (const d of MATCH_DIMS) {
      const est = saint.est[d], st = profile[d]
      if (!est || st.n === 0) continue // dimensão sem dado = ignorada, nunca zero (§9.5)
      const w = CW[est[1]] * (st.n >= 2 ? 1 : 0.5)
      const diff = st.score - est[0]
      num += w * diff * diff; den += w; used++
      const closeness = 1 - Math.abs(diff) / 1.5
      if (closeness >= 0.65 && (Math.abs(est[0]) >= 0.5 || est[1] === 'h')) reasons.push({ dim: d, you: describePos(d, st.score), saint: `${describePos(d, est[0])} (${est[1] === 'h' ? 'evidência forte' : est[1] === 'm' ? 'evidência média' : 'inferência contextual'})`, closeness: closeness * CW[est[1]] })
    }
    if (used < 3) return { saint, index: null, used, reasons: [] }
    const raw = Math.max(0, 1 - Math.sqrt(num / den) / 1.5)
    const factor = 0.7 + 0.3 * Math.min(1, den / 5) // evita premiar perfis com pouca base comparável
    return { saint, index: Math.round(100 * raw * factor), used, reasons: reasons.sort((a, b) => b.closeness - a.closeness).slice(0, 3) }
  })
}

function saintSimilarity(a: Saint, b: Saint): number {
  let s = 0, n = 0
  for (const d of MATCH_DIMS) if (a.est[d] && b.est[d]) { s += Math.abs(a.est[d][0] - b.est[d][0]); n++ }
  return n < 2 ? 0 : 1 - s / n / 1.5
}

export interface Pick { match: Match; why: string }
export interface Roles { principal: Pick | null; complement: Pick | null; growth: Pick | null; growthTarget: string | null; ranking: Match[] }

/** Três papéis distintos (Modelo B): principal, complementar e referência de crescimento (§10). */
export function composeRoles(profile: Profile, matches: Match[]): Roles {
  const ranking = matches.filter((m) => m.index !== null).sort((a, b) => b.index! - a.index!)
  const principal = ranking[0]
  if (!principal) return { principal: null, complement: null, growth: null, growthTarget: null, ranking }
  const used = new Set([principal.saint.id])

  // Complementar: acrescenta afinidade em dimensões marcantes do participante que o principal não cobre
  const salient = MATCH_DIMS.filter((d) => profile[d].n >= 2 && Math.abs(profile[d].score) >= 0.35)
  const uncovered = salient.filter((d) => { const e = principal.saint.est[d]; return !e || Math.abs(profile[d].score - e[0]) > 0.5 })
  let complement: Match | undefined, cBest = -1
  for (const m of ranking.slice(1)) {
    const xs = uncovered.filter((d) => m.saint.est[d]).map((d) => 1 - Math.abs(profile[d].score - m.saint.est[d][0]) / 1.5)
    const sc = 0.55 * (m.index! / 100) + 0.45 * (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0) - (saintSimilarity(principal.saint, m.saint) > 0.85 ? 0.2 : 0)
    if (sc > cBest) { cBest = sc; complement = m }
  }
  if (complement) used.add(complement.saint.id)

  // Crescimento: santo com evidência forte numa dimensão em que o participante pontua menos, ou ligada a um ponto de atenção
  const targets: { dim: string; gap: number; diff?: string }[] = TRAITS.filter((t) => profile[t.id].n >= 2).map((t) => ({ dim: t.id, gap: (1 - profile[t.id].score) / 2 }))
  DIFFS.filter((d) => profile[d.id].n >= 1 && profile[d.id].score >= 0.2).forEach((d) => targets.push({ dim: d.grow, gap: 0.9 * (profile[d.id].score + 1) / 2, diff: d.id }))
  let growth: Match | undefined, gBest = 0, gTarget: string | null = null
  for (const t of targets) for (const m of ranking) {
    const e = m.saint.est[t.dim]
    if (used.has(m.saint.id) || !e || e[0] < 0.5 || e[1] === 'l') continue
    // dividir pela amplitude do perfil evita que santos com muitas dimensões fortes dominem todas as referências de crescimento
    const breadth = Math.pow(Object.values(m.saint.est).filter((x) => x[0] >= 0.5).length, 0.25)
    const gain = (t.gap * e[0] * CW[e[1]]) / breadth
    if (gain > gBest) { gBest = gain; growth = m; gTarget = t.dim }
  }
  if (!growth) { growth = ranking.find((m) => !used.has(m.saint.id)); gTarget = null }

  const nm = (m: Match) => m.saint.name
  return {
    ranking, growthTarget: gTarget,
    principal: { match: principal, why: `Maior afinidade global entre os perfis disponíveis, com ${principal.used} dimensões comparáveis.` },
    complement: complement ? { match: complement, why: uncovered.length ? `Acrescenta afinidade em facetas que ${nm(principal)} não representa tão bem.` : `Afinidade forte numa faceta secundária, com perfil distinto do principal.` } : null,
    growth: growth ? { match: growth, why: gTarget ? `Possível referência de crescimento em “${dimById(gTarget).name}”: a trajetória documentada de ${nm(growth)} oferece um ensinamento, sem sugerir que você seja menos do que alguém.` : 'Referência de contraste: um caminho diferente, útil para ampliar o olhar.' } : null,
  }
}

export interface Attention { id: string; name: string; def: string; tip: string; level: 'moderada' | 'alta' }
export function attentionPoints(profile: Profile): Attention[] {
  return DIFFS.filter((d) => profile[d.id].n >= 1 && profile[d.id].score >= 0.25).sort((a, b) => profile[b.id].score - profile[a.id].score)
    .map((d) => ({ id: d.id, name: d.name, def: d.def, tip: d.tip, level: profile[d.id].score >= 0.6 ? 'alta' : 'moderada' }))
}

/** Frases-resumo (sem determinismo: "tendência", nunca "você é"). */
export function headline(profile: Profile): string[] {
  return MATCH_DIMS.filter((d) => profile[d].n >= 2 && Math.abs(profile[d].score) >= 0.35)
    .sort((a, b) => Math.abs(profile[b].score) - Math.abs(profile[a].score)).slice(0, 4)
    .map((d) => { const x = dimById(d); return x.kind === 'axis' ? `${profile[d].score < 0 ? x.a : x.b} (${x.name.toLowerCase()})` : `${profile[d].score > 0 ? 'possível facilidade em' : 'menor ênfase em'} ${x.name.toLowerCase()}` })
}

// ─────────── Embaralhamento reprodutível (só afeta a ORDEM de exibição, nunca a pontuação) ───────────
export function rng(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
export function shuffled<T>(xs: T[], seed: number): T[] { const r = rng(seed), a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
export const hashStr = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7)
export { saintById, itemById }
