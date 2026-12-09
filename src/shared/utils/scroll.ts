/** Rola suavemente até um elemento da página atual, sem alterar o hash (que é usado pelo roteamento). */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
