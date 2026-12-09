import { useEffect, useRef } from 'react'

export interface SubNavItem { id: string; label: string }
interface Props { items: SubNavItem[]; activeId: string; onSelect: (id: string) => void }

/** Barra de tópicos da página atual (diferente do menu superior, que só leva a outras páginas). */
export default function SubNav({ items, activeId, onSelect }: Props) {
  const listRef = useRef<HTMLDivElement>(null)

  // Mantém o tópico ativo centralizado na barra horizontal, sem rolar a página
  useEffect(() => {
    const list = listRef.current
    const btn = list?.querySelector<HTMLElement>('[aria-current="true"]')
    if (list && btn) list.scrollTo({ left: btn.offsetLeft - list.clientWidth / 2 + btn.clientWidth / 2, behavior: 'smooth' })
  }, [activeId])

  return (
    <nav className="subnav" aria-label="Tópicos desta página">
      <span className="subnav__label">Nesta página</span>
      <div className="subnav__list" ref={listRef}>
        {items.map((it) => (
          <button key={it.id} title={it.label} aria-current={it.id === activeId} className={it.id === activeId ? 'is-on' : ''} onClick={() => onSelect(it.id)}>{it.label}</button>
        ))}
      </div>
    </nav>
  )
}
