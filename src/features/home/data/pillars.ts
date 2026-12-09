/** Dados do diagrama circular "Quatro Pilares". Fonte: PDF "Organização teológica — quatro pilares". */
export interface PillarTheme { id: string; title: string; image: string; text: string; bible: string; cic: string }
export interface Pillar { id: string; title: string; image: string; intro: string; themes: PillarTheme[] }

const img = (name: string) => `/images/diagrama/${name}.jpg`

export const pillars: Pillar[] = [
  { id: 'deus', title: 'Deus', image: img('Deus'), intro: 'Deus é o Ser supremo, eterno e perfeito, um só Deus em três Pessoas. Tudo o que existe recebe Dele o ser.',
    themes: [
      { id: 'pai', title: 'Deus Pai', image: img('deusCriador'), text: 'Origem de tudo o que existe: não é criado nem gerado e é a origem pessoal das relações trinitárias. A criação é obra livre de Deus, distinta do Criador, e é boa porque procede de um Deus bom.', bible: 'Gn 1,1; Gn 1,31; Sl 24,1; Ap 4,11', cic: 'CIC 279–324' },
      { id: 'filho', title: 'Deus Filho', image: img('deusFilho'), text: 'Eternamente gerado pelo Pai e consubstancial a Ele, fez-se homem em Jesus Cristo. Santo Atanásio defendeu sua plena divindade.', bible: 'Jo 1,1-14; Mt 28,19', cic: 'CIC 232–267' },
      { id: 'espirito', title: 'Espírito Santo', image: img('EspiritoSanto'), text: 'É Senhor e dá a vida; procede do Pai e do Filho, conforme a formulação católica do Credo. São Basílio Magno escreveu sobre sua divindade e ação.', bible: 'Jo 14,16-17; 2Cor 13,13', cic: 'CIC 232–267' },
      { id: 'atributos', title: 'Atributos Divinos', image: img('atributosDivinos'), text: 'Onipotência (tudo o que é próprio de sua natureza e não implica contradição), onisciência (conhece passado, presente e futuro) e onipresença (presente a toda a criação, sem se limitar a um lugar). Não são poderes separados nem partes de Deus.', bible: 'Lc 1,37; Sl 139,1-10; Hb 4,13; Jr 23,23-24', cic: 'CIC 198–231' },
    ] },
  { id: 'bem-mal', title: 'O Bem e o Mal', image: img('bem_e_mal'), intro: 'Todo bem procede de Deus; o mal é privação de um bem devido, e o pecado é sua forma moral.',
    themes: [
      { id: 'bem', title: 'Bem', image: img('bem'), text: 'Todo bem tem em Deus sua fonte última. As criaturas são boas por participação: sua bondade é real, mas recebida e limitada.', bible: 'Tg 1,17; Mc 10,18; Gn 1,31', cic: 'CIC 279–324' },
      { id: 'mal', title: 'Mal', image: img('mal'), text: 'Segundo Agostinho e Tomás, o mal é privação de um bem devido, e não uma substância criada por Deus nem um princípio rival. A cegueira é mal num ser que deveria ver; a ausência de visão numa pedra não é.', bible: 'Gn 1,31', cic: 'CIC 309–314' },
      { id: 'pecado', title: 'Pecado', image: img('pecado'), text: 'Ação, palavra, desejo ou omissão contrária à lei eterna de Deus: ruptura com Deus, o próximo, consigo e a criação. Pode ser mortal (matéria grave, plena consciência, consentimento deliberado) ou venial.', bible: '1Jo 3,4; Tg 4,17; Rm 6,23; Gn 3', cic: 'CIC 1846–1876' },
    ] },
  { id: 'humano', title: 'O Ser Humano', image: img('humanos'), intro: 'Criado à imagem de Deus, livre, mas ferido pelo pecado e chamado à santidade pela graça.',
    themes: [
      { id: 'tendencia', title: 'Tendência ao pecado', image: img('pecador'), text: 'A condição humana é transmitida sem a santidade e a justiça originais; não é culpa pessoal pelo ato de Adão e Eva. A inclinação ao pecado (concupiscência) permanece após o Batismo, mas não obriga a pecar.', bible: 'Rm 5,12-19; Rm 7,15-25; Gl 5,16-17', cic: 'CIC 355–421' },
      { id: 'santidade', title: 'Santidade', image: img('santidade'), text: 'Ser separado para Deus e transformado por sua graça. A graça tem primazia; a pessoa coopera livremente pela fé, oração, sacramentos, virtudes e caridade. É dom e caminho, não conquista autônoma.', bible: 'Lv 19,2; Mt 5,48; 1Ts 4,3; 1Pe 1,15-16', cic: 'CIC 2012–2016' },
      { id: 'vocacao', title: 'Vocação', image: img('vocacao'), text: 'Chamado de Deus ao amor, vivido no matrimônio, no sacerdócio, na vida consagrada ou na vocação laical. Não é só escolher uma profissão: é discernir como amar a Deus e ao próximo.', bible: '1Cor 7; Ef 4,1-6; Mt 5,13-16', cic: 'CIC 1700–1748' },
    ] },
  { id: 'igreja', title: 'A Igreja', image: img('Igreja'), intro: 'Cristo é a Cabeça; os fiéis são membros de seu Corpo. A Igreja é santa por Cristo, embora seus membros precisem de purificação.',
    themes: [
      { id: 'cabeca', title: 'Cabeça da Igreja', image: img('cabecaIgreja'), text: 'Cristo ressuscitado permanece vivo e atua na Igreja: é fonte de vida, autoridade suprema e fundamento de santidade. Agostinho fala do Christus totus, Cabeça e membros.', bible: 'Cl 1,18; Ef 1,22-23; Ef 5,23-27; Jo 15,1-5', cic: 'CIC 748–810' },
      { id: 'corpo', title: 'Corpo da Igreja', image: img('corpoIgreja'), text: 'Os fiéis unidos a Cristo pelo Batismo, pela fé e pelos sacramentos. A Igreja é santa por sua origem divina, mas tem pecadores em seu seio e precisa sempre de purificação (CIC 827).', bible: '1Cor 12,12-27; Rm 12,4-5; 1Jo 1,8-10', cic: 'CIC 823–829' },
      { id: 'triunfante', title: 'Peregrina, padecente e triunfante', image: img('igrejaTriunfante'), text: 'Peregrina: fiéis na Terra. Padecente: fiéis que passam pela purificação final. Triunfante: santos na glória. Não são três Igrejas, mas uma só comunhão dos santos.', bible: 'Hb 12,1; Hb 12,22-24; Ap 7,9-17', cic: 'CIC 946–962' },
    ] },
]
