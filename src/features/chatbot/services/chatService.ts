/**
 * Camada de comunicação do chatbot. TODA a integração com a API fica aqui: o componente de tela só chama `askCatholicBot`.
 *
 * Para conectar o Gemini:
 *  1. NÃO coloque a chave da API no código do navegador (qualquer visitante poderia copiá-la).
 *     Crie um pequeno endpoint próprio (função serverless: Vercel, Netlify ou Cloudflare Workers) que guarda a chave
 *     e repassa a mensagem ao Gemini, enviando SYSTEM_PROMPT (src/data/chatbot.ts) como instrução do sistema.
 *  2. Troque o corpo de `askCatholicBot` por um `fetch('/api/chat', { method: 'POST', body: JSON.stringify({ messages }) })`
 *     e retorne o texto da resposta. O parâmetro `signal` permite cancelar a requisição.
 */
export type Role = 'user' | 'bot'
export interface ChatMessage { id: string; role: Role; text: string }

export async function askCatholicBot(_history: ChatMessage[], signal?: AbortSignal): Promise<string> {
  // ── Resposta provisória, enquanto a API não está conectada ──
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, 900)
    signal?.addEventListener('abort', () => { clearTimeout(t); reject(new DOMException('Cancelado', 'AbortError')) })
  })
  return 'Obrigado pela sua mensagem! Ainda não estou conectado ao serviço de respostas, mas essa função chegará em breve. Enquanto isso, explore as páginas do site: Pecado, Sacramentos, Cristologia, Mariologia e outras trazem textos completos sobre o assunto.'
}
