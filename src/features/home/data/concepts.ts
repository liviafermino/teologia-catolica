/** Estatuto doutrinal: separa ensino definido, explicação tradicional e questão aberta (nota de método do PDF). */
export type Status = 'Ensinamento da Igreja' | 'Explicação teológica tradicional' | 'Questão em aberto'

export interface Concept {
  id: string
  title: string
  subtitle: string
  icon: string
  summary: string
  definition: string
  explanation: string[]
  bible: string[]
  cic: string
  implications: string
  /** ids dos conceitos relacionados */
  related: string[]
  status: Status
  thinkers?: string[]
}

export const concepts: Concept[] = [
  { id: 'deus', title: 'Deus', subtitle: 'O Ser Supremo, perfeito e eterno', icon: '☉',
    summary: 'Fundamento necessário de toda a existência; tudo o que existe fora dele recebe dele o ser.',
    definition: 'Deus não é apenas um ser muito poderoso dentro do universo: é o fundamento de toda a existência, o Ser necessário, que não depende de causa anterior.',
    explanation: [
      'Toda realidade contingente — aquilo que poderia não existir — depende, em última instância, de uma realidade que não recebe a existência de outra.',
      'Atributos: eterno, imutável, onipotente (realiza tudo o que é verdadeiramente possível, não uma contradição lógica), onisciente, onipresente (sustenta toda a criação sem se limitar a um lugar), perfeitamente bom, justo e misericordioso.',
      'Um só Deus em três Pessoas: Pai, Filho e Espírito Santo — não três deuses nem três partes, mas uma única natureza divina. O Filho é eternamente gerado e consubstancial ao Pai; o Espírito Santo é Senhor e dá a vida.',
      'Esses atributos ("poderes" é só um termo didático) não são partes separadas: são modos humanos de falar sobre a única e simples natureza divina. Sua justiça não é arbitrária, e sua misericórdia não é indiferença ao mal.' ],
    bible: ['Êxodo 3,14', 'Gênesis 1,1'], cic: 'CIC 26–49', implications: 'Se Deus é o fundamento, tudo o mais é dom recebido, e não necessidade divina.',
    related: ['criacao'], status: 'Ensinamento da Igreja', thinkers: ['Santo Tomás de Aquino', 'Santo Atanásio'] },
  { id: 'criacao', title: 'A Criação', subtitle: 'Um mundo bom, criado por amor', icon: '◍',
    summary: 'Deus cria livremente; a criação é dom, distinta de Deus e dependente dele.',
    definition: 'Deus cria livremente, sem carência a completar. O mundo não é parte de Deus nem emanação inevitável de sua essência.',
    explanation: [
      'Se Deus é perfeitamente bom e Criador, a criação é boa: o ser, enquanto ser, é bom, ainda que limitado e mutável.',
      'A tradição católica rejeita um princípio eterno do mal equivalente a Deus. O mal não é uma substância que Deus tenha criado.' ],
    bible: ['Gênesis 1,31 — “Deus viu tudo o que fizera, e era muito bom.”'], cic: 'CIC 279–324',
    implications: 'Valorização da vida, do corpo e da beleza; gratidão pelo Criador.', related: ['deus','bem-mal','homem'], status: 'Ensinamento da Igreja' },
  { id: 'bem-mal', title: 'O Bem e o Mal', subtitle: 'O mal como privação do bem', icon: '⚖',
    summary: 'Para Santo Agostinho, o mal é privatio boni: privação ou corrupção de um bem devido.',
    definition: 'O mal não precisa ser substância para ser real: a cegueira é real, mas é ausência de visão num ser que, por natureza, deveria ver.',
    explanation: [
      'A vontade humana é boa como capacidade criada; torna-se desordenada quando escolhe um bem limitado contra a ordem do bem maior.',
      'Privação do bem não significa que o sofrimento seja irreal.',
      'É preciso dizer "bem devido", e não só "ausência de bem": a cegueira é mal num ser que deveria ver; a ausência de visão numa pedra não é (Tomás de Aquino).',
      'Essa explicação esclarece o que o mal é, mas não encerra a pergunta sobre por que Deus o permite: exige refletir sobre liberdade, leis naturais, providência e esperança (questão em aberto).' ],
    bible: ['Gênesis 1,31'], cic: 'CIC 309–314', implications: 'Não há mal eterno rival de Deus.',
    related: ['criacao','pecado'], status: 'Explicação teológica tradicional', thinkers: ['Santo Agostinho'] },
  { id: 'homem', title: 'O Homem', subtitle: 'Criatura amada e livre', icon: '♙',
    summary: 'Criado à imagem e semelhança de Deus, com dignidade, liberdade e responsabilidade moral.',
    definition: 'A imagem de Deus está ligada à dignidade pessoal, à capacidade de conhecer e amar, à liberdade e à vocação à comunhão. A pessoa tem dimensão corporal e espiritual.',
    explanation: [
      'A liberdade é um bem: permite agir por amor e responsabilidade. Sendo criada, é limitada e pode ser usada de modo desordenado.',
      'A possibilidade de pecar não é a finalidade da liberdade, mas um risco ligado à possibilidade real de escolher. A liberdade amadurece ao orientar-se ao bem.',
      'Vocação: chamado de Deus ao amor, vivido no matrimônio, no sacerdócio, na vida consagrada ou no estado laical. Santidade: pertencer a Deus e ser transformado por sua graça; a graça tem primazia e a pessoa coopera livremente.' ],
    bible: ['Gênesis 1,26-27'], cic: 'CIC 355–384', implications: 'Dignidade e responsabilidade pelas próprias escolhas.',
    related: ['criacao','pecado'], status: 'Ensinamento da Igreja' },
  { id: 'pecado', title: 'O Pecado', subtitle: 'A ruptura da comunhão com Deus', icon: '✦',
    summary: 'Pecado original (condição herdada) e pecado pessoal (mortal ou venial).',
    definition: 'Os primeiros seres humanos foram criados em santidade e justiça originais. O pecado original é a ruptura dessa comunhão por desobediência livre.',
    explanation: [
      'É transmitido por propagação, não por imitação: é uma condição recebida, não culpa pessoal pelo ato de Adão. A natureza permanece boa, mas ferida.',
      'Consequências: perda da harmonia com Deus, consigo, com os outros e com a criação; concupiscência; sofrimento e morte.',
      'Pecado mortal exige matéria grave, pleno conhecimento e consentimento deliberado; o venial fere a caridade sem destruir a graça da mesma forma.',
      'Gênesis comunica verdades teológicas; a Igreja afirma a realidade do pecado original, mas não exige tratar os detalhes literários como reportagem.' ],
    bible: ['Gênesis 3', 'Romanos 5,12'], cic: 'CIC 385–421; 1846–1876',
    implications: 'O pecado não é mera infração de regras: é desordem que fere relações.', related: ['bem-mal','homem','morte'], status: 'Ensinamento da Igreja', thinkers: ['Santo Agostinho'] },
  { id: 'morte', title: 'A Morte', subtitle: 'Consequência do pecado, vencida por Cristo', icon: '☠',
    summary: 'Ligada à condição humana ferida, mas não é a palavra final.',
    definition: 'A fé cristã não vê a morte como o destino último para o qual a pessoa foi criada.',
    explanation: [
      'A esperança cristã não nega a morte: afirma que a ressurreição de Cristo inaugura a vitória sobre ela.',
      'A teologia reconhece dimensões biológicas; nem cada morte é punição por culpa pessoal (questão em aberto).' ],
    bible: ['1 Coríntios 15,54-55'], cic: 'CIC 1005–1014', implications: 'Esperança na ressurreição.', related: ['pecado','redencao'], status: 'Ensinamento da Igreja' },
  { id: 'redencao', title: 'Cristo e a Redenção', subtitle: 'O amor que nos salva', icon: '✝',
    summary: 'O Filho encarnado vence o pecado e a morte por sua vida, morte e ressurreição.',
    definition: 'Na Encarnação, o Filho eterno assume a natureza humana sem deixar de ser Deus: verdadeiro Deus e verdadeiro homem.',
    explanation: [
      'Na cruz, Cristo se oferece livremente por amor e obediência ao Pai. Na ressurreição vence a morte e abre o caminho da vida nova.',
      'Santo Anselmo (Cur Deus Homo) refletiu sobre pecado, justiça e redenção, sem esgotar as explicações: a Igreja destaca também Cristo como novo Adão, vencedor e mediador da nova aliança. Sacrifício, resgate, vitória, reconciliação e satisfação iluminam o mesmo mistério.',
      'A salvação é oferecida a todos, mas não é automática: a graça precede, acompanha e torna possível a resposta livre.' ],
    bible: ['João 1,14', 'Filipenses 2,6-11'], cic: 'CIC 456–682', implications: 'Deus não abandona a humanidade.',
    related: ['morte','sacramentos'], status: 'Ensinamento da Igreja', thinkers: ['Santo Anselmo', 'Santo Irineu de Lyon'] },
  { id: 'sacramentos', title: 'O Batismo e os Sacramentos', subtitle: 'Os sinais visíveis da graça de Deus', icon: '❖',
    summary: 'Sinais eficazes da graça, instituídos por Cristo e confiados à Igreja.',
    definition: 'Não são meros rituais simbólicos nem mecanismos mágicos: neles Cristo age. A frutuosa recepção envolve a disposição da pessoa.',
    explanation: [
      'O batismo perdoa os pecados, liberta do pecado original, faz filhos adotivos e incorpora à Igreja. A concupiscência permanece como ocasião de combate espiritual, sem ser pecado pessoal.',
      'Crianças são batizadas porque a graça é dom gratuito; pais e padrinhos assumem a educação na fé.' ],
    bible: ['Mateus 28,19', 'João 3,5'], cic: 'CIC 1113–1134; 1210–1666', implications: 'Graça e conversão caminham juntas.',
    related: ['redencao','igreja','vida-crista'], status: 'Ensinamento da Igreja' },
  { id: 'igreja', title: 'A Igreja', subtitle: 'Corpo de Cristo, santa e formada por pecadores', icon: '⛪',
    summary: 'Cristo é a Cabeça; os fiéis são membros de seu Corpo. Santa por Cristo, com membros que precisam de purificação.',
    definition: 'Cristo ressuscitado, vivo e atuante, é a Cabeça da Igreja: fonte de vida, autoridade suprema e fundamento de santidade. O Corpo é formado pelos fiéis unidos a ele pelo Batismo, pela fé e pelos sacramentos.',
    explanation: [
      'Não existem duas Igrejas, uma divina e perfeita e outra humana e pecadora: a Igreja é santa por sua origem em Deus, por Cristo e pelo Espírito, e seus membros terrenos ainda precisam de conversão (CIC 827).',
      'Igreja peregrina (na Terra), padecente (em purificação) e triunfante (os santos na glória): uma só comunhão dos santos.' ],
    bible: ['Cl 1,18', 'Ef 5,23-27', '1Cor 12,12-27', 'Hb 12,1'], cic: 'CIC 748–810; 823–829; 946–962', implications: 'Presença de pecadores não torna pecaminosa sua Cabeça nem sua doutrina.',
    related: ['sacramentos','vida-crista'], status: 'Ensinamento da Igreja', thinkers: ['Santo Agostinho (Christus totus)', 'São Tomás de Aquino'] },
  { id: 'vida-crista', title: 'A Vida Cristã', subtitle: 'Um caminho de alegria e santidade', icon: '❀',
    summary: 'Resposta à graça: fé, esperança, caridade, virtude e santidade.',
    definition: 'Se a criação é boa, a vida cristã não exige desprezar o corpo, a beleza, a amizade ou os prazeres legítimos; o problema é a desordem.',
    explanation: [
      'A temperança não é ausência de prazer, mas desfrutar dos bens de modo equilibrado e racional. Para Santo Tomás, virtudes são disposições estáveis que aperfeiçoam a pessoa.',
      'A graça não elimina a liberdade: cura-a e fortalece-a. São Francisco de Assis exemplifica o louvor ao Criador sem divinizar a natureza.',
      'As boas obras não compram a salvação; são fruto da graça e da cooperação livre.' ],
    bible: ['1 Coríntios 13,13', 'Efésios 2,8-10'], cic: 'CIC 1987–2029',
    implications: 'A santidade não é deixar de viver, mas aprender a viver corretamente.', related: ['sacramentos','igreja','vida-eterna'], status: 'Ensinamento da Igreja', thinkers: ['Santo Tomás de Aquino','São Francisco de Assis'] },
  { id: 'vida-eterna', title: 'A Vida Eterna', subtitle: 'A comunhão com Deus', icon: '✧',
    summary: 'Finalidade última: comunhão com Deus e ressurreição — não simples fuga do mundo.',
    definition: 'A Igreja proclama a vontade salvífica universal de Deus e, ao mesmo tempo, leva a sério a liberdade, a conversão e o juízo.',
    explanation: ['A Glória de Deus é o fim último de todas as coisas; em Cristo encontramos a verdadeira vida.'],
    bible: ['Apocalipse 21,3-4'], cic: 'CIC 1020–1060', implications: 'Esperança cristã.', related: ['vida-crista'], status: 'Ensinamento da Igreja' },
]

export const sacraments = [
  { group: 'Iniciação Cristã', items: [
    ['Batismo','Porta da vida cristã: nascimento novo, perdão dos pecados, incorporação à Igreja.'],
    ['Crisma','Fortalece a graça batismal; ligada ao dom do Espírito Santo e ao testemunho da fé.'],
    ['Eucaristia','Memorial do sacrifício de Cristo, verdadeiramente presente sob pão e vinho; centro da vida da Igreja.'] ] },
  { group: 'Cura', items: [
    ['Penitência e Reconciliação','Perdão dos pecados após o batismo, mediante conversão, confissão e absolvição.'],
    ['Unção dos Enfermos','Graça, consolo e fortalecimento ao fiel gravemente enfermo ou debilitado pela idade.'] ] },
  { group: 'A Serviço da Comunhão e da Missão', items: [
    ['Ordem','Configura fiéis a Cristo para o serviço ministerial: diaconato, presbiterato, episcopado.'],
    ['Matrimônio','Aliança conjugal entre homem e mulher, ordenada ao bem dos cônjuges e à geração e educação dos filhos.'] ] },
]

