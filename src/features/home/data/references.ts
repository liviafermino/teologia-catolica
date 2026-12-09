/** Santos, teólogos e biblioteca de referências. Reúne o conteúdo de todos os PDFs de estudo. */
export interface Thinker { name: string; contribution: string; works: string }

export const thinkers: Thinker[] = [
  { name: 'Santo Agostinho de Hipona', contribution: 'Mal como privação do bem; vontade ferida, pecado e graça; Trindade; Christus totus (Cristo Cabeça e membros); orgulho como a criatura querendo ser princípio de si mesma.', works: 'Confissões; Enchiridion; De Trinitate' },
  { name: 'São Tomás de Aquino', contribution: 'Fé e razão; atributos divinos; mal como privação de um bem devido; virtudes, graça e dons do Espírito Santo; vícios capitais; Corpo Místico.', works: 'Suma Teológica (I-II q. 68 e 84; II-II q. 8, 9, 19, 35, 45, 52, 118, 121, 139, 148, 153–154, 158, 162)' },
  { name: 'Santo Anselmo de Cantuária', contribution: 'Reflexão sobre a necessidade e a obra da redenção.', works: 'Cur Deus Homo' },
  { name: 'Santo Irineu de Lyon', contribution: 'Criação, encarnação e Cristo como recapitulador: salvação como restauração da humanidade em Deus.', works: 'Contra as Heresias' },
  { name: 'São Francisco de Assis', contribution: 'Louvor a Deus pela criação, simplicidade, pobreza evangélica e fraternidade com as criaturas.', works: 'Cântico das Criaturas' },
  { name: 'Santo Atanásio', contribution: 'Defesa da plena divindade do Filho e da doutrina trinitária.', works: 'Contra os Arianos' },
  { name: 'São Basílio Magno', contribution: 'Divindade e ação do Espírito Santo; denúncia da acumulação indiferente aos pobres.', works: 'Tratado sobre o Espírito Santo' },
  { name: 'São Gregório Magno', contribution: 'Ascensão espiritual dos dons: do temor de Deus à sabedoria.', works: 'Homilias sobre Ezequiel' },
  { name: 'Santa Teresa de Ávila', contribution: 'Oração, conversão interior e união com Deus.', works: 'Castelo Interior; Livro da Vida' },
  { name: 'Santa Teresinha do Menino Jesus', contribution: 'Confiança, amor e fidelidade nas pequenas ações; a Igreja como Corpo em que o amor é essencial.', works: 'História de uma Alma' },
  { name: 'São Francisco de Sales', contribution: 'Mansidão e domínio de si; vida devota para todos os estados de vida.', works: 'Introdução à Vida Devota' },
]

export const catechismRefs: [string, string][] = [
  ['§§ 26–49', 'O ser humano é capaz de Deus'], ['§§ 198–231', 'Deus: unidade e nome divino'], ['§§ 232–267', 'A Santíssima Trindade'],
  ['§§ 279–324', 'A criação e a providência'], ['§§ 355–421', 'O ser humano, a queda e o pecado original'], ['§§ 456–682', 'Cristo, Encarnação, Paixão e Ressurreição'],
  ['§§ 748–810', 'A Igreja, Corpo de Cristo'], ['§§ 823–829', 'A santidade da Igreja'], ['§§ 946–962', 'A comunhão dos santos'],
  ['§§ 1113–1134; 1210–1666', 'Os sacramentos'], ['§§ 1700–1748', 'Dignidade humana e liberdade'], ['§§ 1805–1832', 'Virtudes, dons e frutos do Espírito'],
  ['§§ 1846–1876', 'O pecado: mortal, venial e vícios'], ['§§ 1987–2029', 'A graça e a justificação'], ['§§ 2012–2016', 'Chamado universal à santidade'],
  ['§§ 2337–2359; 2401–2409; 2534–2541', 'Castidade, justiça e cobiça'],
]

export const bibleByTheme: [string, string][] = [
  ['Deus Criador', 'Gn 1,1-31; Sl 24,1; Ap 4,11'], ['Santíssima Trindade', 'Mt 28,19; Jo 1,1-14; Jo 14,16-17; 2Cor 13,13'],
  ['Atributos divinos', 'Lc 1,37; Sl 139; Jr 23,23-24; Hb 4,13; At 17,27-28'], ['Bem e mal', 'Mc 10,18; Tg 1,17; Gn 1,31'],
  ['Pecado e queda', 'Gn 3; Rm 5,12-19; Rm 6,23; 1Jo 3,4'], ['Liberdade e conflito interior', 'Rm 7,15-25; Gl 5,16-17; Tg 4,17'],
  ['Santidade', 'Lv 19,2; Mt 5,48; 1Ts 4,3; 1Pe 1,15-16'], ['Vocação', '1Cor 7; Ef 4,1-6; Mt 5,13-16'],
  ['Igreja, Corpo de Cristo', 'Cl 1,18; Ef 5,23-27; 1Cor 12,12-27; Rm 12,4-5'], ['Comunhão dos santos', 'Hb 12,1-24; Ap 7,9-17'],
  ['Dons do Espírito Santo', 'Is 11,1-3; Rm 8,14-17; 1Cor 2,10-16; Gl 5,16-25'],
]

export const officialLinks: [string, string][] = [
  ['Catecismo da Igreja Católica (Vaticano)', 'https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html'],
  ['Catecismo §§ 1830–1832: dons e frutos', 'https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap1_1699-1876_po.html'],
  ['Papa Francisco, Audiência de 9/4/2014 (dons)', 'https://www.vatican.va/content/francesco/pt/audiences/2014/documents/papa-francesco_20140409_udienza-generale.html'],
  ['São João Paulo II, Carta aos sacerdotes, 1998', 'https://www.vatican.va/content/john-paul-ii/pt/letters/1998/documents/hf_jp-ii_let_31031998_priests.html'],
]
