/** Fonte: PDF "Os sete dons do Espírito Santo". */
export interface Gift { id: string; name: string; icon: string; summary: string; example: string; bible: string; cic: string; saints: string }

export const gifts: Gift[] = [
  { id: 'sabedoria', name: 'Sabedoria', icon: '☉', summary: 'Julgar e apreciar a realidade à luz de Deus, percebendo o valor das coisas em relação ao fim último. Não é acumular informação nem brilho intelectual: ajuda a amar o que conduz a Deus e a relativizar o passageiro.',
    example: 'Entre prestígio e agir com justiça, a pessoa considera o que é verdadeiro, bom e compatível com a amizade com Deus.', bible: 'Is 11,2; 1Rs 3,5–12; 1Cor 2,6–16; Tg 3,13–18', cic: 'CIC 1831', saints: 'Tomás de Aquino (STh II-II, q. 45). Papa Francisco: ver as realidades com os olhos de Deus.' },
  { id: 'entendimento', name: 'Entendimento', icon: '✧', summary: 'Ilumina a inteligência para penetrar mais fundo nas verdades reveladas e perceber a coerência da fé e o sentido espiritual da Palavra. Não elimina toda dúvida nem esgota o mistério.',
    example: 'Ao ler a Bíblia, não fica na superfície: procura o que Deus revela e como a passagem se relaciona com Cristo.', bible: 'Is 11,2; Lc 24,25–27.44–45; 1Cor 2,12–14; Ef 1,17–18', cic: 'CIC 1831', saints: 'Tomás de Aquino (STh II-II, q. 8).' },
  { id: 'conselho', name: 'Conselho', icon: '❖', summary: 'Ajuda a discernir, em situações concretas, o que convém para permanecer fiel a Deus. Aperfeiçoa a prudência; não a substitui por impulsos arbitrários ou "mensagens privadas".',
    example: 'Diante de uma decisão difícil, busca a verdade, pondera consequências, escuta conselhos sábios e reza, sem confundir desejo pessoal com inspiração divina.', bible: 'Is 11,2; Jo 14,26; Jo 16,13; Tg 1,5', cic: 'CIC 1831; 1806', saints: 'Tomás de Aquino (STh II-II, q. 52).' },
  { id: 'fortaleza', name: 'Fortaleza', icon: '♜', summary: 'Firmeza sobrenatural para perseverar no bem diante de dificuldades, tentações e até perseguições. Não é agressividade nem ausência de medo: é coragem ordenada pela caridade e pela verdade.',
    example: 'Permanecer fiel à consciência sob pressão, defender um injustiçado, resistir a uma tentação persistente.', bible: 'Is 11,2; At 4,18–31; Rm 8,26–39; 2Tm 1,7', cic: 'CIC 1831; 1808', saints: 'Tomás de Aquino (STh II-II, q. 139). Os mártires: sustentados pela graça, não pela ausência de medo.' },
  { id: 'ciencia', name: 'Ciência', icon: '◍', summary: 'Reconhecer o sentido das criaturas em relação a Deus: são boas enquanto criaturas, mas não são o bem absoluto. Usar o mundo sem idolatrá-lo e sem desprezá-lo.',
    example: 'Ter dinheiro, tecnologia, beleza ou conhecimento sem fazer deles o sentido último da vida.', bible: 'Is 11,2; Sb 13,1–5; Rm 1,19–23; Rm 8,19–22', cic: 'CIC 1831; 299–301', saints: 'Tomás de Aquino (STh II-II, q. 9). São Francisco de Assis: louvor a Deus pelas criaturas.' },
  { id: 'piedade', name: 'Piedade', icon: '♡', summary: 'Relacionar-se com Deus com amor filial, reverência e confiança, reconhecendo-o como Pai. Não é sentimentalismo nem formalismo; favorece a atitude fraterna, pois quem reconhece Deus como Pai reconhece os outros como irmãos.',
    example: 'Rezar como filho que se dirige ao Pai, e não só por obrigação ou medo; tratar os outros com respeito e misericórdia.', bible: 'Is 11,2 (enumeração dos sete); Rm 8,14–16; Gl 4,4–7; 1Tm 4,8', cic: 'CIC 1831; 2565–2566', saints: 'Tomás de Aquino (STh II-II, q. 121). São Paulo: filiação adotiva como obra do Espírito (Rm 8,15).' },
  { id: 'temor', name: 'Temor de Deus', icon: '✝', summary: 'Reverência diante da santidade e grandeza de Deus, com o desejo de não se separar dele pelo pecado. Não é pânico diante de um Deus cruel: na maturidade é temor filial, o de quem teme ofender aquele a quem ama.',
    example: 'Recusar uma injustiça mesmo que ninguém descobrisse, por não querer romper a amizade com Deus nem ferir o próximo.', bible: 'Is 11,2–3; Pr 1,7; Sl 111(110),10; Mt 10,28; 1Jo 4,18', cic: 'CIC 1831; 1828', saints: 'Tomás de Aquino distingue temor servil e filial (STh II-II, q. 19). Gregório Magno: do temor à sabedoria.' },
]

export const notThey = [
  ['Virtudes teologais', 'Fé, esperança e caridade, que têm Deus como origem, motivo e objeto (CIC 1812–1829).'],
  ['Virtudes cardeais', 'Prudência, justiça, fortaleza e temperança (CIC 1805–1809). O dom da fortaleza é distinto da virtude moral da fortaleza.'],
  ['Carismas', 'Graças especiais para o bem da Igreja e o serviço dos outros (CIC 799–801).'],
  ['Frutos do Espírito', 'Efeitos que amadurecem na vida cristã (CIC 1832; Gl 5,22–23). Os dons são disposições; os frutos são resultados.'],
]

export const growth = ['Vida sacramental: Eucaristia e Reconciliação.', 'Oração e escuta da Palavra, formando a consciência pela Escritura e pelo ensino da Igreja.', 'Prática das virtudes: a graça não dispensa o esforço moral; aperfeiçoa-o.', 'Discernimento: examinar se uma inspiração é compatível com o Evangelho, a doutrina e a caridade.', 'Humildade: não presumir iluminação especial nem usar a linguagem dos dons para impor decisões.', 'Caridade: o crescimento espiritual deve produzir amor concreto a Deus e ao próximo.']
