/**
 * Dimensões universais do teste (definidas ANTES e independentemente dos santos; ver Especificação §1.2).
 * Eixos bipolares: valor -1 = polo A, +1 = polo B. Dimensões independentes: -1..+1 internamente, exibidas de 0 a 100.
 */
export type DimKind = 'axis' | 'trait' | 'diff'
export interface Dim { id: string; kind: DimKind; name: string; a?: string; b?: string; def: string }

export const AXES: Dim[] = [
  { id: 'proc', kind: 'axis', name: 'Processamento', a: 'Analítico', b: 'Intuitivo', def: 'Decompor e examinar razões versus captar padrões e formar impressões globais. Não opõe razão e fé.' },
  { id: 'orient', kind: 'axis', name: 'Orientação', a: 'Contemplativo', b: 'Ativo', def: 'Preferência por recolhimento e reflexão versus intervenção e execução.' },
  { id: 'inter', kind: 'axis', name: 'Interação', a: 'Reservado', b: 'Social', def: 'Menor exposição social versus busca frequente de interação.' },
  { id: 'decisao', kind: 'axis', name: 'Decisão', a: 'Deliberado', b: 'Espontâneo', def: 'Ponderar antes de agir versus decidir com rapidez. Não é juízo moral.' },
  { id: 'org', kind: 'axis', name: 'Organização', a: 'Estruturado', b: 'Flexível', def: 'Planos, rotinas e procedimentos versus adaptação e abertura a mudanças.' },
  { id: 'expr', kind: 'axis', name: 'Expressão', a: 'Discreto', b: 'Expressivo', def: 'Comunicação contida versus aberta e manifesta. Não mede coragem nem verdade.' },
  { id: 'aprend', kind: 'axis', name: 'Aprendizagem', a: 'Teórico', b: 'Experiencial', def: 'Modelos, conceitos e leitura versus aprender pela prática e pela vivência.' },
  { id: 'atuacao', kind: 'axis', name: 'Atuação', a: 'Autônomo', b: 'Colaborativo', def: 'Executar e decidir individualmente versus construir ações em cooperação.' },
]

export const TRAITS: Dim[] = [
  { id: 'persev', kind: 'trait', name: 'Perseverança', def: 'Manter esforço e compromisso diante de obstáculos e demora. Não é rigidez.' },
  { id: 'sens', kind: 'trait', name: 'Sensibilidade ao sofrimento', def: 'Perceber sinais de necessidade, vulnerabilidade ou dor alheia. Perceber não garante agir.' },
  { id: 'servir', kind: 'trait', name: 'Disposição para servir', def: 'Oferecer ajuda concreta e assumir tarefas em benefício de outros. Não é a virtude sobrenatural da caridade.' },
  { id: 'criat', kind: 'trait', name: 'Criatividade', def: 'Produzir conexões, alternativas, expressões ou soluções originais.' },
  { id: 'inic', kind: 'trait', name: 'Iniciativa', def: 'Começar ações e assumir responsabilidade sem depender de instruções. Não é impulsividade.' },
  { id: 'lider', kind: 'trait', name: 'Liderança e orientação', def: 'Organizar, explicar, coordenar ou ajudar um grupo a avançar. Não é dominância.' },
  { id: 'autoc', kind: 'trait', name: 'Autoconhecimento reflexivo', def: 'Reconhecer padrões próprios, motivações, limites e erros.' },
  { id: 'const', kind: 'trait', name: 'Constância prática', def: 'Manter hábitos e compromissos ao longo do tempo. Não é perfeccionismo.' },
  { id: 'formacao', kind: 'trait', name: 'Abertura à formação', def: 'Disposição para aprender, rever ideias e receber orientação. Não é aceitar tudo passivamente.' },
]

/** Camada separada de "possíveis pontos de atenção" (nunca diagnóstico). `grow` = traço-alvo para a referência de crescimento. */
export const DIFFS: (Dim & { tip: string; grow: string })[] = [
  { id: 'impuls', kind: 'diff', name: 'Impulsividade', def: 'Agir sem considerar informações ou consequências relevantes.', tip: 'Antes de decisões importantes, experimente uma pausa curta para listar o que ainda não sabe.', grow: 'autoc' },
  { id: 'rigidez', kind: 'diff', name: 'Rigidez', def: 'Dificuldade de adaptar os meios quando o contexto mudou.', tip: 'Pergunte-se: o objetivo mudou ou apenas o caminho? Quase sempre o que muda é o caminho.', grow: 'formacao' },
  { id: 'reconhec', kind: 'diff', name: 'Busca de reconhecimento', def: 'Dependência excessiva de elogios ou aprovação.', tip: 'Pratique um serviço discreto por semana, sem contar a ninguém.', grow: 'servir' },
  { id: 'orgint', kind: 'diff', name: 'Orgulho intelectual', def: 'Resistência a rever opiniões ou admitir limites do próprio conhecimento.', tip: 'Procure o melhor argumento contrário à sua opinião e tente enunciá-lo com justiça.', grow: 'formacao' },
  { id: 'evasao', kind: 'diff', name: 'Evasão de conflito', def: 'Evitar conversas necessárias por medo de desaprovação.', tip: 'Escolha uma conversa adiada e prepare duas frases claras e respeitosas para começá-la.', grow: 'inic' },
  { id: 'inconst', kind: 'diff', name: 'Inconstância', def: 'Abandonar compromissos quando diminui o entusiasmo.', tip: 'Reduza a meta ao menor passo diário possível e mantenha-o por duas semanas.', grow: 'const' },
  { id: 'introsp', kind: 'diff', name: 'Excesso de introspecção', def: 'Refletir sem converter conclusões em ação.', tip: 'Ao fim de uma reflexão, escreva uma única ação concreta e marque quando fará.', grow: 'servir' },
  { id: 'limites', kind: 'diff', name: 'Dificuldade de limites', def: 'Assumir responsabilidades alheias sem discernimento.', tip: 'Antes de dizer "sim", pergunte: isto é meu? Tenho condições reais de fazer bem?', grow: 'autoc' },
]

export const ALL_DIMS: Dim[] = [...AXES, ...TRAITS, ...DIFFS]
export const dimById = (id: string): Dim => ALL_DIMS.find((d) => d.id === id)!
export const MATCH_DIMS = [...AXES, ...TRAITS].map((d) => d.id)
