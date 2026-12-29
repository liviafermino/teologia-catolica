import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { SAINTS } from '../data/saints'

type SaintsPageProps = { saintId?: string }

const TITLE_PREFIX = /^(?:(?:santa|santo|são|sã|sao|beata|beato|venerável|veneravel|serva de deus|servo de deus|bem-aventurada|bem-aventurado|irmã|irmão|frei|frade|dom|padre|madre|monsenhor|baba)\s+)/i

function nameForSorting(name: string) {
  let result = name.trim()
  while (TITLE_PREFIX.test(result)) result = result.replace(TITLE_PREFIX, '').trim()
  return result
}

const alphabetizedSaints = [...SAINTS].sort((a, b) =>
  nameForSorting(a.name).localeCompare(nameForSorting(b.name), 'pt-BR', { sensitivity: 'base' }) ||
  a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }),
)

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const saintGroups = alphabet.map((letter) => ({
  letter,
  saints: alphabetizedSaints.filter((saint) =>
    nameForSorting(saint.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().startsWith(letter),
  ),
})).filter((group) => group.saints.length > 0)
const availableLetters = new Set(saintGroups.map((group) => group.letter))

function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim()
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const above = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1))
      diagonal = above
    }
  }
  return row[b.length]
}

function searchScore(query: string, saintName: string) {
  const cleanedQuery = normalizeSearch(nameForSorting(query))
  const cleanedName = normalizeSearch(nameForSorting(saintName))
  if (!cleanedQuery) return Infinity
  if (cleanedName === cleanedQuery) return 0
  if (cleanedName.startsWith(cleanedQuery)) return 1
  if (cleanedName.includes(cleanedQuery)) return 2

  const words = cleanedName.split(/\s+/)
  const queryWords = cleanedQuery.split(/\s+/)
  let score = 0
  for (const queryWord of queryWords) {
    const best = Math.min(...words.map((word) => {
      if (word.startsWith(queryWord)) return 0.15 + (word.length - queryWord.length) * 0.01
      const distance = editDistance(queryWord, word)
      const allowed = queryWord.length >= 7 ? 2 : queryWord.length >= 4 ? 1 : 0
      return distance <= allowed ? 0.4 + distance + Math.abs(word.length - queryWord.length) * 0.03 : Infinity
    }))
    if (!Number.isFinite(best)) return Infinity
    score += best
  }
  return score
}

function portraitFallback(name: string) {
  const initials = name.replace(/^(Santo|Santa|São|Sã|Venerável|Serva de Deus|Servo de Deus)\s+/i, '')
    .split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 640"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#514332"/><stop offset="1" stop-color="#171512"/></linearGradient></defs><rect width="480" height="640" fill="url(#g)"/><circle cx="240" cy="250" r="128" fill="none" stroke="#b99859" stroke-opacity=".55" stroke-width="3"/><text x="240" y="278" text-anchor="middle" fill="#f3e9d1" font-family="Georgia,serif" font-size="82">${initials}</text><path d="M72 480h336" stroke="#b99859" stroke-opacity=".55"/><text x="240" y="530" text-anchor="middle" fill="#e7d9b6" font-family="Georgia,serif" font-size="24">Imagem não disponível</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export default function SaintsPage({ saintId }: SaintsPageProps) {
  const [query, setQuery] = useState('')
  const [activeLetter, setActiveLetter] = useState(saintGroups[0]?.letter ?? 'A')
  const alphabetRef = useRef<HTMLElement>(null)
  const draggingPointer = useRef<number | null>(null)

  useEffect(() => {
    if (saintId) return
    const sections = saintGroups.map(({ letter }) => ({
      letter,
      element: document.getElementById(`saints-letter-${letter}`),
    })).filter((section) => section.element !== null)
    let frame = 0
    const update = () => {
      frame = 0
      const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height ?? 60
      let current = sections[0]?.letter
      for (const section of sections) {
        if (section.element!.getBoundingClientRect().top > headerHeight + 32) break
        current = section.letter
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]?.letter ?? current
      }
      if (current) setActiveLetter(current)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [saintId])

  const goToLetter = (letter: string) => {
    if (!availableLetters.has(letter)) return
    const section = document.getElementById(`saints-letter-${letter}`)
    if (!section) return
    const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height ?? 60
    window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top - headerHeight - 20, behavior: 'instant' })
    setActiveLetter(letter)
  }

  const selectLetterAt = (clientY: number) => {
    const bounds = alphabetRef.current?.getBoundingClientRect()
    if (!bounds || bounds.height === 0) return
    const index = Math.max(0, Math.min(alphabet.length - 1, Math.floor((clientY - bounds.top) / bounds.height * alphabet.length)))
    goToLetter(alphabet[index])
  }
  const startAlphabetDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    event.preventDefault()
    draggingPointer.current = event.pointerId
    event.currentTarget.setPointerCapture(event.pointerId)
    selectLetterAt(event.clientY)
  }
  const endAlphabetDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (draggingPointer.current === event.pointerId) draggingPointer.current = null
  }
  const suggestions = useMemo(() => {
    if (!query.trim()) return []
    return SAINTS.map((item) => ({ item, score: searchScore(query, item.name) }))
      .filter(({ score }) => Number.isFinite(score))
      .sort((a, b) => a.score - b.score || a.item.name.localeCompare(b.item.name, 'pt-BR'))
      .slice(0, 6)
  }, [query])
  const saint = saintId ? SAINTS.find((item) => item.id === saintId) : undefined

  if (saintId) {
    if (!saint) {
      return (
        <main className="page saint-profile">
          <a className="saint-profile__back" href="#/santos">← Voltar aos santos</a>
          <h1>Santo não encontrado</h1>
        </main>
      )
    }

    return (
      <main className="page saint-profile">
        <a className="saint-profile__back" href="#/santos">← Voltar aos santos</a>
        <header className="page__head">
          <h1>{saint.name}</h1>
          <p className="hero__sub">{saint.dates}</p>
          <p className="saint-profile__tag">{saint.tag}</p>
          <p className="sd__status">Status eclesial: {saint.ecclesialStatus ?? 'Santo(a) canonizado(a)'}{saint.statusVerified && <> · verificado em {saint.statusVerified}</>}</p>
        </header>

        <section className="saint-profile__section saint-profile__intro">
          <img className="saint-profile__portrait" src={`/images/santos/${saint.image ?? `${saint.id}.jpg`}`} alt={`Retrato de ${saint.name}`} style={{ objectPosition: saint.pos }} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = portraitFallback(saint.name) }} />
          <h2>Vida</h2>
          {saint.life.split(/\n{2,}/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <h2>{saint.evid.length ? 'Como se relacionava com Deus' : 'Tradição espiritual'}</h2>
          <p>{saint.god}</p>
          {saint.evid.length > 0 && <p className="sd__trait"><em>Traço espiritual:</em> {saint.trait}</p>}
        </section>
        {saint.evid.length ? <section className="saint-profile__section">
          <h2>Aspectos documentados</h2>
          <div className="sd__table">
            {saint.evid.map(([aspect, level, description]) => (
              <div key={aspect}><strong>{aspect}</strong><small>{level}</small><span>{description}</span></div>
            ))}
          </div>
        </section> : <section className="saint-profile__section"><h2>Perfil introdutório</h2><p>Esta ficha ainda não possui estimativas individuais suficientes para a análise comparativa do teste. O status eclesial é uma classificação preliminar indicada na fonte citada e deve ser confirmado em registro oficial.</p></section>}
        <section className="saint-profile__section">
          <h2>Limites do perfil</h2>
          <p>{saint.limits}</p>
        </section>
        <aside className="sd__ask"><small>Para refletir</small><p>{saint.growth}</p></aside>
        <p className="note">Fontes para leitura: {saint.sources} {saint.sourceUrl && <a href={saint.sourceUrl} target="_blank" rel="noreferrer">Consultar a fonte</a>} {saint.licenseUrl && <a href={saint.licenseUrl} target="_blank" rel="noreferrer">{saint.licenseLabel}</a>}</p>
        {saint.statusSource && <p className="note">Fonte do status eclesial: {saint.statusSource}</p>}
      </main>
    )
  }

  return (
    <main className="page saints-directory">
      <h1 className="saints-directory__title">Santos e santas</h1>
      <div className="saints-directory__search">
        <label htmlFor="saint-search">Pesquisar santo ou santa</label>
        <input id="saint-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Digite um nome…" autoComplete="off" role="combobox" aria-autocomplete="list" aria-expanded={query.trim().length > 0} aria-controls={query.trim() ? 'saint-search-results' : undefined} />
        {query.trim() && <div id="saint-search-results" className="saints-directory__suggestions" role="listbox" aria-label="Resultados prováveis">
          {suggestions.length ? suggestions.map(({ item }) => (
            <a role="option" aria-selected="false" href={`#/santos/${item.id}`} key={item.id}>
              <img src={`/images/santos/${item.image ?? `${item.id}.jpg`}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = portraitFallback(item.name) }} />
              <span>{item.name}</span>
            </a>
          )) : <p>Nenhum nome parecido encontrado. Tente outro trecho do nome.</p>}
        </div>}
      </div>
      <nav
        ref={alphabetRef}
        className="saints-alphabet"
        aria-label="Navegação alfabética dos santos"
        onPointerDown={startAlphabetDrag}
        onPointerMove={(event) => {
          if (draggingPointer.current === event.pointerId) selectLetterAt(event.clientY)
        }}
        onPointerUp={endAlphabetDrag}
        onPointerCancel={endAlphabetDrag}
        onLostPointerCapture={endAlphabetDrag}
      >
        {alphabet.map((letter) => (
          <button
            key={letter}
            type="button"
            aria-label={`Ir para a letra ${letter}`}
            aria-current={activeLetter === letter ? 'location' : undefined}
            aria-disabled={!availableLetters.has(letter)}
            onClick={(event) => { if (event.detail === 0) goToLetter(letter) }}
          >{letter}</button>
        ))}
      </nav>
      {saintGroups.map(({ letter, saints }) => (
        <section className="saints-directory__group" id={`saints-letter-${letter}`} key={letter} aria-label={`Santos com a letra ${letter}`}>
          <h2 className="saints-directory__letter">{letter}</h2>
          <div className="saints-directory__grid">
          {saints.map((item) => (
          <a className="saints-directory__link" href={`#/santos/${item.id}`} key={item.id} aria-label={`Conheça ${item.name}`}>
            <img src={`/images/santos/${item.image ?? `${item.id}.jpg`}`} alt={item.name} loading="lazy" style={{ objectPosition: item.pos }} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = portraitFallback(item.name) }} />
            <span>{item.name}</span>
          </a>
          ))}
          </div>
        </section>
      ))}
      <p className="saints-directory__credits"><a href="/images/santos/ATTRIBUTIONS.md" target="_blank" rel="noreferrer">Créditos e licenças das imagens</a></p>
    </main>
  )
}
