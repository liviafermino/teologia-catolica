/**
 * Banco de perguntas (instrumento v1.0, PILOTO). Os pesos são hipóteses de projeto, a revisar em estudo-piloto.
 *  - l = concordância, f = frequência, e = facilidade percebida, s = escolha situacional.
 *  - Itens l/f/e: `w` é o peso com sinal (positivo empurra para o polo B / mais do traço; negativo é item invertido).
 *  - Itens s: cada alternativa traz o valor (-1..+1) que atribui à dimensão.
 *  - `core: true` = núcleo comum (todos respondem). `core: false` = reserva do bloco adaptativo.
 *  Nenhuma pergunta cita santos nem sugere a resposta "mais virtuosa" (Especificação §6.1).
 */
export type Kind = 'l' | 'f' | 'e' | 's'
export interface Opt { t: string; v: number }
export interface Item { id: string; k: Kind; q: string; dim: string; w: number; opts?: Opt[]; core: boolean }

const mk = (k: Kind) => (id: string, q: string, dim: string, w: number, core = true): Item => ({ id, k, q, dim, w, core })
const L = mk('l'), F = mk('f'), E = mk('e')
const S = (id: string, q: string, dim: string, opts: [string, number][], core = true): Item => ({ id, k: 's', q, dim, w: 1, core, opts: opts.map(([t, v]) => ({ t, v })) })

export const ITEMS: Item[] = [
  // ───────── Eixos (núcleo: 2 por eixo) ─────────
  L('p1', 'Antes de aceitar uma ideia nova, gosto de examinar os argumentos passo a passo.', 'proc', -1),
  S('p2', 'Você precisa estudar um assunto difícil. Qual caminho costuma escolher primeiro?', 'proc', [['Dividir o assunto em partes e analisar cada uma com cuidado', -0.8], ['Buscar a visão geral e perceber como as partes se conectam', 0.8], ['Conversar sobre ele até algo fazer sentido', 0.3]]),
  L('o1', 'Quando estou sob pressão, preciso de um tempo em silêncio antes de agir.', 'orient', -1),
  S('o2', 'Surge um problema sério na sua comunidade ou grupo. O que tende a fazer primeiro?', 'orient', [['Parar, refletir e buscar clareza interior antes de qualquer iniciativa', -0.8], ['Observar um pouco e só depois decidir como agir', -0.2], ['Procurar quem pode ajudar e já começar a agir', 0.8]]),
  L('i1', 'Recarrego minhas energias estando com outras pessoas, mais do que estando sozinho(a).', 'inter', 1),
  L('i2', 'Num dia livre, minha tendência é procurar companhia em vez de ficar sozinho(a).', 'inter', 1),
  L('d1', 'Antes de uma decisão importante, levanto informações e comparo alternativas por um bom tempo.', 'decisao', -1),
  S('d2', 'Aparece uma oportunidade importante com prazo curto. O que você tende a fazer?', 'decisao', [['Pedir mais tempo para avaliar riscos e alternativas', -0.8], ['Consultar alguém de confiança e responder logo em seguida', -0.1], ['Decidir rápido com o que sei e ajustar depois', 0.8]]),
  L('g1', 'Sinto-me melhor quando tenho rotina e horários definidos.', 'org', -1),
  L('g2', 'Mudanças de plano de última hora não me incomodam; adapto-me com facilidade.', 'org', 1),
  L('e1', 'Costumo dizer abertamente o que sinto e penso, mesmo diante de um grupo.', 'expr', 1),
  S('e2', 'Você precisa comunicar algo importante a um grupo. Como prefere fazê-lo?', 'expr', [['Escrever com calma uma mensagem clara e contida', -0.6], ['Conversar individualmente com cada pessoa', -0.3], ['Falar diante de todos, com exemplos, gestos e emoção', 0.8]]),
  L('a1', 'Aprendo melhor entendendo a teoria antes de colocar em prática.', 'aprend', -1),
  L('a2', 'Só entendo de verdade uma coisa depois de vivê-la ou praticá-la.', 'aprend', 1),
  L('c1', 'Rendo mais trabalhando em equipe do que sozinho(a).', 'atuacao', 1),
  S('c2', 'Você recebe uma tarefa importante e tem liberdade para organizá-la. O que faz?', 'atuacao', [['Faço por conta própria, do meu jeito', -0.8], ['Faço a parte principal sozinho(a) e peço opinião no final', -0.2], ['Divido com outras pessoas e decidimos juntos', 0.8]]),

  // ───────── Dimensões independentes (núcleo: 2 por dimensão) ─────────
  L('pe1', 'Quando começo algo importante, costumo ir até o fim, mesmo que demore.', 'persev', 1),
  F('pe2', 'Com que frequência você continua um projeto difícil mesmo sem resultados rápidos?', 'persev', 1),
  L('se1', 'Percebo quando alguém está sofrendo, mesmo que a pessoa não diga nada.', 'sens', 1),
  F('se2', 'Com que frequência você nota sinais de dificuldade em pessoas próximas e pergunta como elas estão?', 'sens', 1),
  F('sv1', 'Com que frequência você assume tarefas para ajudar alguém sem que lhe peçam?', 'servir', 1),
  S('sv2', 'Alguém que você conhece está com uma dificuldade prática (mudança, doença, burocracia). O que provavelmente faz?', 'servir', [['Ofereço uma ajuda concreta e específica, e vou até lá', 0.9], ['Pergunto se precisa de algo e fico à disposição', 0.4], ['Envio uma mensagem de apoio', 0.0], ['Espero que a pessoa peça ajuda', -0.6]]),
  E('cr1', 'Quão fácil é para você criar ideias, textos, imagens ou soluções fora do comum?', 'criat', 1),
  L('cr2', 'Costumo juntar ideias de áreas diferentes para resolver um problema.', 'criat', 1),
  L('in1', 'Costumo começar projetos sem esperar que alguém me peça.', 'inic', 1),
  S('in2', 'Uma tarefa necessária ficou sem responsável no grupo. O que faz?', 'inic', [['Assumo e começo', 0.9], ['Proponho que alguém assuma e ofereço ajuda', 0.2], ['Espero para ver se alguém se move', -0.7]]),
  L('ld1', 'Em grupos, as pessoas costumam me pedir orientação ou que eu organize as coisas.', 'lider', 1),
  E('ld2', 'Quão fácil é para você explicar algo a outras pessoas ou coordenar um grupo?', 'lider', 1),
  L('au1', 'Costumo refletir sobre por que agi de certo modo e o que posso aprender com isso.', 'autoc', 1),
  F('au2', 'Com que frequência você examina seus próprios erros e motivações?', 'autoc', 1),
  F('co1', 'Com que frequência você mantém um hábito (estudo, exercício, oração, rotina) por semanas seguidas?', 'const', 1),
  L('co2', 'Perco o ritmo dos meus compromissos quando o entusiasmo diminui.', 'const', -1),
  L('fo1', 'Gosto de receber correções e orientação de quem sabe mais do que eu.', 'formacao', 1),
  F('fo2', 'Com que frequência você muda de opinião depois de estudar ou ouvir bons argumentos?', 'formacao', 1),

  // ───────── Possíveis pontos de atenção (núcleo: 1 por indicador) ─────────
  L('im1', 'Costumo agir primeiro e pensar depois, e às vezes me arrependo de não ter avaliado melhor.', 'impuls', 1),
  L('ri1', 'Tenho dificuldade em mudar meu plano, mesmo quando as circunstâncias mudaram.', 'rigidez', 1),
  L('rc1', 'Sinto-me desanimado(a) quando meu esforço não é notado ou elogiado.', 'reconhec', 1),
  L('oi1', 'É difícil para mim admitir, diante de outras pessoas, que não sei algo.', 'orgint', 1),
  L('ev1', 'Evito conversas difíceis, mesmo sabendo que são necessárias.', 'evasao', 1),
  L('ic1', 'Costumo abandonar projetos quando o entusiasmo inicial acaba.', 'inconst', 1),
  L('is1', 'Penso tanto numa situação que acabo não fazendo nada a respeito.', 'introsp', 1),
  L('li1', 'Assumo responsabilidades que não são minhas e depois me sinto sobrecarregado(a).', 'limites', 1),

  // ───────── Reserva do bloco adaptativo (1 por dimensão) ─────────
  L('p3', 'Muitas vezes percebo o "todo" de um problema antes de conseguir explicar os detalhes.', 'proc', 1, false),
  L('o3', 'Prefiro resolver as coisas fazendo algo concreto a ficar muito tempo refletindo.', 'orient', 1, false),
  L('i3', 'Costumo iniciar conversas com pessoas que acabei de conhecer.', 'inter', 1, false),
  L('d3', 'Tomo decisões rapidamente e raramente volto atrás para reavaliar.', 'decisao', 1, false),
  L('g3', 'Prefiro seguir um procedimento já testado a improvisar.', 'org', -1, false),
  L('e3', 'Quando algo me toca, costumo expressar por palavras, arte, música ou gestos.', 'expr', 1, false),
  L('a3', 'Prefiro um bom livro ou uma boa aula a tentar e errar até acertar.', 'aprend', -1, false),
  L('c3', 'Sinto-me mais à vontade decidindo sozinho(a) do que construindo consenso.', 'atuacao', -1, false),
  L('pe3', 'Diante de obstáculos repetidos, costumo mudar de objetivo.', 'persev', -1, false),
  L('se3', 'Tenho dificuldade em perceber o que os outros estão sentindo.', 'sens', -1, false),
  L('sv3', 'Tenho facilidade em dedicar tempo a ajudar, mesmo quando isso atrapalha meus planos.', 'servir', 1, false),
  L('cr3', 'Prefiro soluções conhecidas e testadas a inventar algo novo.', 'criat', -1, false),
  L('in3', 'Costumo esperar instruções antes de começar algo novo.', 'inic', -1, false),
  L('ld3', 'Evito assumir a responsabilidade de coordenar outras pessoas.', 'lider', -1, false),
  L('au3', 'Raramente paro para pensar em meus próprios limites e padrões de comportamento.', 'autoc', -1, false),
  L('co3', 'Consigo cumprir pequenas tarefas diárias com regularidade, dia após dia.', 'const', 1, false),
  L('fo3', 'Tenho dificuldade em aceitar quando alguém me corrige.', 'formacao', -1, false),
  L('im2', 'Já tomei decisões importantes por impulso, sem ter todas as informações.', 'impuls', 1, false),
  L('ri2', 'Fico desconfortável quando algo não segue o método que eu planejei.', 'rigidez', 1, false),
  L('rc2', 'Penso muito no que os outros vão achar do que faço.', 'reconhec', 1, false),
  L('oi2', 'Mantenho minha opinião mesmo quando surgem bons argumentos contrários.', 'orgint', 1, false),
  L('ev2', 'Costumo concordar para evitar desconforto, mesmo discordando por dentro.', 'evasao', 1, false),
  L('ic2', 'Tenho muitas coisas começadas e poucas terminadas.', 'inconst', 1, false),
  L('is2', 'Passo muito tempo analisando meus sentimentos sem chegar a nenhuma ação.', 'introsp', 1, false),
  L('li2', 'Tenho dificuldade em dizer "não", mesmo quando já estou no limite.', 'limites', 1, false),
]

export const CORE = ITEMS.filter((i) => i.core)
export const POOL = ITEMS.filter((i) => !i.core)
export const itemById = (id: string): Item => ITEMS.find((i) => i.id === id)!
export const MAX_ADAPTIVE = 10

export const SCALES: Record<Exclude<Kind, 's'>, string[]> = {
  l: ['Discordo totalmente', 'Discordo parcialmente', 'Nem concordo nem discordo', 'Concordo parcialmente', 'Concordo totalmente'],
  f: ['Nunca', 'Raramente', 'Às vezes', 'Frequentemente', 'Quase sempre'],
  e: ['Muito difícil', 'Difícil', 'Nem fácil nem difícil', 'Fácil', 'Muito fácil'],
}
