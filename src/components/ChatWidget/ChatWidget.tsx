import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { askCatholicBot, type ChatMessage } from '../../services/chatService'
import { BOT_NAME, DISCLAIMER, SUGGESTIONS, WELCOME } from '../../data/chatbot'

const STORE = 'chat:v1'
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36)
const welcome = (): ChatMessage => ({ id: 'welcome', role: 'bot', text: WELCOME })
const load = (): ChatMessage[] => { try { const s = localStorage.getItem(STORE); return s ? (JSON.parse(s) as ChatMessage[]) : [welcome()] } catch { return [welcome()] } }

/** Caixa de conversa flutuante (canto inferior direito). A resposta vem de `askCatholicBot` (services/chatService.ts). */
export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(load)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(messages.slice(-60))) } catch { /* ignora */ } }, [messages])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading, open])
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 250) }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const send = async (raw: string) => {
    const text = raw.trim()
    if (!text || loading) return
    const next = [...messages, { id: uid(), role: 'user' as const, text }]
    setMessages(next); setInput(''); setLoading(true)
    abortRef.current = new AbortController()
    try {
      const reply = await askCatholicBot(next, abortRef.current.signal)
      setMessages((m) => [...m, { id: uid(), role: 'bot', text: reply }])
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setMessages((m) => [...m, { id: uid(), role: 'bot', text: 'Desculpe, não consegui responder agora. Tente novamente em instantes.' }])
    } finally { setLoading(false) }
  }
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }
  const clear = () => { abortRef.current?.abort(); setLoading(false); setMessages([welcome()]) }

  return (
    <div className="chat">
      <AnimatePresence>
        {open && (
          <motion.section className="chat__panel" role="dialog" aria-label={BOT_NAME} initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }} transition={{ duration: 0.22 }}>
            <header className="chat__head">
              <span className="chat__avatar" aria-hidden>✝</span>
              <div><strong>{BOT_NAME}</strong><small>Fé, sacramentos e santos</small></div>
              <button onClick={clear} title="Limpar conversa" aria-label="Limpar conversa">⟲</button>
              <button onClick={() => setOpen(false)} title="Fechar" aria-label="Fechar chat">×</button>
            </header>
            <div className="chat__log" aria-live="polite">
              {messages.map((m) => <div key={m.id} className={`chat__msg chat__msg--${m.role}`}>{m.text}</div>)}
              {messages.length === 1 && !loading && <div className="chat__sugg">{SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
              {loading && <div className="chat__msg chat__msg--bot chat__typing" aria-label="Digitando"><i /><i /><i /></div>}
              <div ref={endRef} />
            </div>
            <p className="chat__note">{DISCLAIMER}</p>
            <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(input) }}>
              <textarea ref={inputRef} rows={1} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} placeholder="Escreva sua pergunta…" aria-label="Mensagem" maxLength={1000} />
              <button type="submit" disabled={!input.trim() || loading} aria-label="Enviar">➤</button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <motion.button className="chat__fab" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar chat' : 'Abrir chat com o assistente'} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
        {open ? '×' : '💬'}
      </motion.button>
    </div>
  )
}
