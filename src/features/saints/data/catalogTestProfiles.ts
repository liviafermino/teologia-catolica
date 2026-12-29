import type { Conf, Saint } from './saints'

// Estimativas editoriais de ações documentadas. Não são diagnósticos psicológicos.
type Profile = Pick<Saint, 'evid' | 'est' | 'trait' | 'god' | 'limits' | 'growth'>
const labels: Record<string, string> = {
  expr: 'Expressão', inic: 'Iniciativa', lider: 'Liderança e orientação', servir: 'Disposição para servir',
  atuacao: 'Atuação colaborativa', proc: 'Processamento analítico',
  aprend: 'Aprendizagem teórica', formacao: 'Abertura à formação',
  const: 'Constância prática', orient: 'Orientação contemplativa',
}
type Evidence = [string, number, Conf, string]
function profile(evidence: Evidence[], trait: string, god: string): Profile {
  return {
    evid: evidence.map(([dim, , confidence, text]) => [labels[dim], confidence === 'm' ? 'Média' : 'Contextual', text]),
    est: Object.fromEntries(evidence.map(([dim, value, confidence]) => [dim, [value, confidence] as [number, Conf]])),
    trait, god,
    limits: 'As estimativas descrevem práticas registradas em seu contexto histórico. Não medem santidade, personalidade completa ou motivações íntimas. A documentação pode conter tradições hagiográficas.',
    growth: 'Como posso transformar meus compromissos em serviço concreto e aprender com outras pessoas?',
  }
}
function foundation(start: string, organization: string, service: string, trait: string, god: string): Profile {
  return profile([
    ['inic', 0.65, 'l', start],
    ['lider', 0.7, 'm', organization],
    ['servir', 0.75, 'm', service],
    ['atuacao', 0.55, 'l', organization],
  ], trait, god)
}
function scholarship(study: string, writing: string, teaching: string, trait: string, god: string): Profile {
  return profile([
    ['proc', -0.65, 'm', study],
    ['aprend', -0.65, 'm', writing],
    ['formacao', 0.65, 'l', study],
    ['servir', 0.55, 'l', teaching],
  ], trait, god)
}
export const CATALOG_TEST_PROFILES: Record<string, Profile> = {
  'agnes-praga': foundation(
    'Fundou um mosteiro de clarissas em Praga.',
    'Organizou uma comunidade de clarissas em Praga.',
    'Participou da fundação de um hospital.',
    'Vida franciscana e cuidado de pessoas necessitadas.',
    'A opção pela vida das clarissas esteve ligada à pobreza evangélica, à oração e ao cuidado dos pobres.'),
  'anne-bartholomew': profile([
    ['atuacao', 0.75, 'm', 'Colaborou com Teresa de Ávila nas fundações carmelitas.'],
    ['inic', 0.65, 'm', 'Participou da implantação da reforma carmelita na França.'],
    ['lider', 0.65, 'm', 'Assumiu responsabilidades em comunidades da reforma.'],
  ], 'Colaboração e responsabilidade na reforma carmelita.', 'Viveu a oração carmelita e a vida comunitária no contexto da reforma teresiana.'),
  'candida-jesus': foundation(
    'Fundou a Congregação das Filhas de Jesus.',
    'Organizou uma congregação dedicada à formação.',
    'A congregação assumiu a educação cristã de meninas.',
    'Iniciativa na educação cristã.', 'Relacionou a vida religiosa à educação e à confiança em Deus.'),
  'clelia-barbieri': foundation(
    'Reuniu as mulheres que deram origem às Irmãs Mínimas de Nossa Senhora das Dores.',
    'Orientou a pequena comunidade dedicada à catequese.',
    'Participou da formação religiosa de crianças e adultos.',
    'Catequese e vida comunitária.', 'Sua vida de oração esteve ligada à catequese e ao cuidado da comunidade.'),
  'frances-schervier': foundation(
    'Fundou as Irmãs Pobres de São Francisco.',
    'Organizou a comunidade para o atendimento de pessoas vulneráveis.',
    'As irmãs cuidaram de doentes e de pessoas marginalizadas.',
    'Organização do cuidado aos vulneráveis.', 'A espiritualidade franciscana encontrou expressão no atendimento aos necessitados.'),
  'genoveva-torres': foundation(
    'Fundou as Irmãs do Sagrado Coração de Jesus e dos Santos Anjos.',
    'Organizou casas de acolhimento para mulheres.',
    'A obra oferecia acolhimento a mulheres em situação de solidão.',
    'Acolhimento e organização comunitária.', 'A devoção ao Sagrado Coração acompanhou a vida de acolhimento e oração.'),
  'giulia-salzano': foundation(
    'Fundou as Irmãs Catequistas do Sagrado Coração.',
    'Organizou a catequese por meio de uma comunidade religiosa.',
    'Dedicou-se à formação cristã de crianças e adultos.',
    'Serviço pela catequese.', 'Unia a devoção ao Sagrado Coração ao ensino da fé.'),
  'mary-euphrasia-pelletier': foundation(
    'Fundou a Congregação de Nossa Senhora da Caridade do Bom Pastor.',
    'Organizou a expansão das casas da congregação.',
    'As casas ofereciam acolhimento e formação a mulheres e meninas.',
    'Coordenação de obras de acolhimento.', 'A imagem evangélica do Bom Pastor orientou a vida da congregação.'),
  'maria-canossa': foundation(
    'Fundou as Filhas da Caridade Canossianas.',
    'Organizou comunidades voltadas à educação e à catequese.',
    'Promoveu a educação e a formação religiosa de pessoas pobres.',
    'Educação e caridade organizada.', 'Sua espiritualidade ligou o seguimento de Cristo ao serviço educativo.'),
  'maria-troncatti': profile([
    ['servir', 0.85, 'm', 'Trabalhou como enfermeira entre comunidades Shuar no Equador.'],
    ['orient', 0.65, 'm', 'Exerceu trabalho missionário e atendimento direto aos doentes.'],
    ['atuacao', 0.6, 'l', 'A missão salesiana envolvia trabalho com a comunidade religiosa e local.'],
  ], 'Cuidado direto na missão.', 'A vida salesiana integrou oração, missão e cuidado dos enfermos.'),
  'maria-bernarda-butler': foundation(
    'Fundou as Franciscanas Missionárias de Maria Auxiliadora.',
    'Organizou a congregação em missões na América do Sul.',
    'Participou de obras missionárias e assistenciais na Colômbia e no Equador.',
    'Organização de missões.', 'A vida franciscana se expressou na oração e no serviço missionário.'),
  'maria-mazzarello': foundation(
    'Cofundou com João Bosco o Instituto das Filhas de Maria Auxiliadora.',
    'Participou da organização da comunidade e de suas obras educativas.',
    'Dedicou-se à educação de meninas.',
    'Educação em colaboração.', 'Sua espiritualidade salesiana uniu vida de oração e educação das jovens.'),
  'maria-soledad-torres': foundation(
    'Fundou as Servas de Maria Ministras dos Enfermos.',
    'Organizou uma congregação para atender doentes em suas casas.',
    'A comunidade prestava cuidados aos enfermos no domicílio.',
    'Cuidado domiciliar dos enfermos.', 'A devoção mariana esteve ligada ao serviço concreto aos doentes.'),
  'maria-rosa-molas': foundation(
    'Fundou as Irmãs de Nossa Senhora da Consolação.',
    'Organizou uma comunidade para obras educativas e assistenciais.',
    'A congregação atuou na educação e na assistência.',
    'Consolação por meio do cuidado.', 'A devoção a Nossa Senhora da Consolação acompanhou o serviço educativo.'),
  'maria-curcio': foundation(
    'Fundou as Carmelitas Missionárias de Santa Teresa do Menino Jesus.',
    'Organizou a comunidade religiosa voltada à formação de jovens.',
    'A obra dedicou-se ao cuidado e à educação de crianças e jovens.',
    'Formação de jovens no carisma carmelita.', 'A oração carmelita esteve associada à missão educativa.'),
  'maria-scrilli': foundation(
    'Fundou o Instituto de Nossa Senhora do Carmo.',
    'Organizou uma comunidade dedicada ao ensino.',
    'O instituto promoveu a educação cristã de meninas.',
    'Educação na tradição carmelita.', 'A espiritualidade carmelita acompanhou o compromisso com a educação.'),
  'maria-chappotin': foundation(
    'Fundou as Franciscanas Missionárias de Maria.',
    'Organizou comunidades missionárias em diferentes países.',
    'A congregação promoveu missões e obras educativas.',
    'Missão e organização comunitária.', 'A oração e a entrega missionária marcaram a vida da congregação.'),
  'maria-de-mattias': foundation(
    'Fundou as Adoradoras do Sangue de Cristo.',
    'Organizou comunidades e escolas em localidades rurais italianas.',
    'Promoveu escolas e catequese para a população local.',
    'Catequese em comunidades rurais.', 'A devoção ao Sangue de Cristo orientou a oração e a missão educativa.'),
  'maria-cristina-brando': foundation(
    'Fundou as Irmãs Vítimas Expiadoras de Jesus Sacramentado.',
    'Organizou a comunidade religiosa e suas obras de ensino.',
    'Dedicou-se à educação de meninas.',
    'Educação e oração eucarística.', 'A devoção eucarística se relacionou com a vida comunitária e o ensino.'),
  'elisabeth-hesselblad': foundation(
    'Restaurou a Ordem do Santíssimo Salvador de Santa Brígida.',
    'Organizou novas comunidades da família brigitina.',
    'A vida das comunidades incluiu acolhimento e hospitalidade.',
    'Restauração da vida comunitária.', 'A oração brigitina e a hospitalidade marcaram a vida religiosa restaurada.'),
  'rose-philippine-duchesne': foundation(
    'Fundou escolas e missões na América do Norte.',
    'Participou da implantação da Sociedade do Sagrado Coração nos Estados Unidos.',
    'Dedicou-se à educação de jovens na missão.',
    'Educação e missão.', 'A espiritualidade do Sagrado Coração acompanhou a vida missionária e educativa.'),
  'maria-kasper': foundation(
    'Fundou as Servas Pobres de Jesus Cristo.',
    'Organizou a comunidade para assistência e educação.',
    'As irmãs cuidavam de pessoas pobres e doentes.',
    'Assistência organizada aos pobres.', 'A vida religiosa esteve ligada à oração e ao cuidado dos necessitados.'),
  'antonio-claret': foundation(
    'Fundou a Congregação dos Missionários Filhos do Imaculado Coração de Maria.',
    'Organizou uma congregação dedicada à pregação missionária.',
    'Dedicou-se à pregação e à formação religiosa.',
    'Pregação e formação missionária.', 'A missão de anunciar o Evangelho orientou a oração e a pregação.'),
  'camilo-lellis': foundation(
    'Fundou a ordem dos Ministros dos Enfermos.',
    'Organizou o atendimento aos doentes por meio da comunidade.',
    'Dedicou-se diretamente ao cuidado dos enfermos.',
    'Cuidado direto e organização hospitalar.', 'Via no cuidado dos doentes uma forma concreta de servir a Cristo.'),
  'eugenio-mazenod': foundation(
    'Fundou a comunidade que se tornou a dos Oblatos de Maria Imaculada.',
    'Organizou missões populares e a formação dos membros.',
    'A comunidade se dedicou ao anúncio do Evangelho aos pobres.',
    'Missões populares e formação.', 'A vida comunitária e a missão foram orientadas pelo anúncio aos pobres.'),
  'gaspar-bufalo': foundation(
    'Fundou os Missionários do Preciosíssimo Sangue.',
    'Organizou uma comunidade de missionários itinerantes.',
    'A comunidade realizou missões populares e pregação.',
    'Pregação missionária em comunidade.', 'A devoção ao Preciosíssimo Sangue esteve ligada à missão de pregar.'),
  'jose-calazans': foundation(
    'Fundou as Escolas Pias.',
    'Organizou uma comunidade dedicada ao ensino.',
    'Promoveu escolas para crianças pobres.',
    'Ensino acessível e organização escolar.', 'A educação das crianças foi assumida como serviço cristão.'),
  'marcelino-champagnat': foundation(
    'Fundou os Irmãos Maristas.',
    'Organizou comunidades de irmãos dedicadas ao ensino.',
    'A congregação abriu escolas para a formação de crianças e jovens.',
    'Educação marista.', 'A espiritualidade mariana esteve ligada ao trabalho educativo.'),
  'luis-orione': foundation(
    'Fundou a Pequena Obra da Divina Providência.',
    'Organizou comunidades e obras assistenciais.',
    'Promoveu obras de acolhimento e assistência a pessoas vulneráveis.',
    'Assistência e confiança na providência.', 'O serviço aos vulneráveis esteve ligado à confiança na providência.'),
  'pedro-fourier': foundation(
    'Participou da fundação da Congregação de Nossa Senhora.',
    'Organizou com Alix Le Clerc comunidades dedicadas ao ensino.',
    'A obra promoveu a educação de meninas.',
    'Educação e colaboração.', 'A formação cristã das jovens integrou sua atuação pastoral.'),
  'pedro-nolasco': foundation(
    'Participou da fundação da Ordem de Nossa Senhora das Mercês.',
    'Organizou a comunidade mercedária para a redenção de cativos.',
    'A missão da ordem era resgatar pessoas em cativeiro.',
    'Organização do resgate de cativos.', 'A missão de redenção de cativos orientou a vida religiosa da ordem.'),
  'joao-matha': foundation(
    'Fundou com Félix de Valois a Ordem da Santíssima Trindade.',
    'Organizou uma comunidade dedicada à redenção de cativos.',
    'A ordem se dedicou ao resgate de pessoas em cativeiro.',
    'Colaboração no resgate de cativos.', 'A vida trinitária esteve ligada ao serviço de redenção dos cativos.'),
  'anselmo-cantuaria': scholarship(
    'Desenvolveu argumentos filosóficos e teológicos sobre a fé.',
    'O Proslogion apresenta uma investigação racional sobre Deus.',
    'Como arcebispo, assumiu responsabilidades de orientação pastoral.',
    'Reflexão teológica e orientação pastoral.', 'Sua busca da compreensão da fé se desenvolveu na oração e no estudo.'),
  'jeronimo': scholarship(
    'Dedicou-se ao estudo das línguas e dos textos bíblicos.',
    'Seu trabalho de tradução bíblica exigiu comparação e estudo textual.',
    'Orientou leitores e comunidades por meio de cartas e comentários.',
    'Estudo bíblico e orientação espiritual.', 'A leitura das Escrituras ocupou lugar central em sua vida de estudo e oração.'),
  'pedro-canisio': scholarship(
    'Estudou teologia e participou de debates sobre a fé.',
    'Organizou o ensino da doutrina em seus catecismos.',
    'Ensinou e pregou em diferentes regiões da Europa.',
    'Catequese e ensino sistemático.', 'A formação na fé orientou sua pregação e seu trabalho catequético.'),
  'isidoro-sevilha': scholarship(
    'Reuniu e organizou conhecimentos em obras de caráter enciclopédico.',
    'As Etimologias estruturam conhecimentos de diversas áreas.',
    'Como bispo, promoveu a formação do clero.',
    'Organização do conhecimento e formação.', 'O estudo e o ensino serviram à vida pastoral de sua Igreja.'),
  'joao-avila': scholarship(
    'Estudou teologia e elaborou ensinamentos para a pregação.',
    'Escreveu obras de orientação espiritual como Audi, filia.',
    'Pregou e orientou sacerdotes e outras pessoas.',
    'Ensino e direção espiritual.', 'A oração e a pregação acompanharam sua formação e orientação de outros.'),
  'benedicta-cambiagio': foundation(
    'Fundou as Irmãs Beneditinas da Providência.',
    'Organizou uma comunidade dedicada à educação de meninas.',
    'Promoveu a formação de meninas em situação de pobreza.',
    'Educação e assistência.', 'A confiança na providência acompanhou o serviço educativo.'),
  'anne-javouhey': foundation(
    'Fundou as Irmãs de São José de Cluny.',
    'Organizou comunidades e missões da congregação em diferentes territórios.',
    'A congregação desenvolveu obras educativas e assistenciais.',
    'Missão e educação.', 'A oração comunitária acompanhou a missão e a educação.'),
  'marguerite-bourgeoys': foundation(
    'Fundou a Congregação de Notre-Dame de Montreal.',
    'Organizou escolas e uma comunidade de educadoras na Nova França.',
    'Dedicou-se à educação de meninas.',
    'Educação na comunidade missionária.', 'A vida de fé esteve ligada ao ensino e à hospitalidade.'),
  'maria-carmen-salles': foundation(
    'Fundou as Concepcionistas Missionárias do Ensino.',
    'Organizou uma comunidade religiosa voltada ao ensino.',
    'A congregação se dedicou à educação de meninas e mulheres.',
    'Organização do ensino.', 'A espiritualidade concepcionista acompanhou o compromisso educativo.'),
  'maria-rafols': foundation(
    'Cofundou as Irmãs da Caridade de Santa Ana.',
    'Organizou o cuidado de enfermos em Zaragoza com a comunidade.',
    'Participou da assistência hospitalar aos doentes.',
    'Assistência hospitalar.', 'O cuidado dos enfermos foi uma expressão concreta de sua vida religiosa.'),
  'caritas-brader': foundation(
    'Fundou uma congregação de missionárias franciscanas.',
    'Organizou comunidades missionárias na América do Sul.',
    'Dedicou-se a obras missionárias e educativas na Colômbia.',
    'Missão franciscana.', 'A vida franciscana se desenvolveu na oração e na missão.'),
  'celina-chludzinska': foundation(
    'Cofundou as Irmãs da Ressurreição.',
    'Participou da organização de comunidades dedicadas à formação.',
    'A congregação promoveu a educação religiosa.',
    'Formação comunitária.', 'A espiritualidade da Ressurreição orientou a vida da comunidade.'),
  'maria-domenica-mantovani': foundation(
    'Cofundou as Pequenas Irmãs da Sagrada Família.',
    'Participou da organização da comunidade e de sua expansão.',
    'A congregação prestou assistência em comunidades rurais.',
    'Assistência em comunidades rurais.', 'A vida comunitária foi orientada pelo exemplo da Sagrada Família.'),
  'antonio-zaccaria': foundation(
    'Cofundou os Clérigos Regulares de São Paulo.',
    'Participou da organização da comunidade dos barnabitas.',
    'Promoveu a pregação e a renovação da vida cristã.',
    'Pregação e renovação pastoral.', 'A oração e a pregação estiveram ligadas à renovação pastoral.'),
  'bede-veneravel': scholarship(
    'Estudou as Escrituras e produziu comentários bíblicos.',
    'Organizou a História Eclesiástica do Povo Inglês a partir de fontes anteriores.',
    'Sua atividade monástica incluiu ensino e transmissão de conhecimentos.',
    'Estudo bíblico e histórico.', 'O estudo das Escrituras se desenvolveu no contexto da oração monástica.'),
  'boaventura': scholarship(
    'Elaborou obras teológicas sobre o itinerário da mente para Deus.',
    'Escreveu sobre a vida de Francisco de Assis e a tradição franciscana.',
    'Como ministro-geral, orientou a comunidade franciscana.',
    'Teologia e orientação comunitária.', 'A reflexão teológica esteve ligada à contemplação e à vida franciscana.'),
  'cirilo-jerusalem': scholarship(
    'Preparou catequeses sobre a fé e os sacramentos.',
    'Suas catequeses organizaram a exposição de temas da iniciação cristã.',
    'Como bispo de Jerusalém, orientou a formação dos fiéis.',
    'Catequese e liturgia.', 'A formação na fé esteve ligada à vida litúrgica da comunidade.'),
  'hilario-poitiers': scholarship(
    'Desenvolveu argumentos teológicos sobre a Trindade.',
    'Em Sobre a Trindade, organizou uma defesa da fé nicena.',
    'Como bispo, ensinou no contexto das controvérsias do século IV.',
    'Teologia e ensino pastoral.', 'A reflexão sobre a fé esteve ligada ao ministério episcopal.'),
  'gertrude-great': profile([
    ['orient', -0.7, 'm', 'A vida monástica de Helfta foi marcada pela oração e pela liturgia.'],
    ['const', 0.65, 'l', 'A participação na vida monástica envolvia práticas litúrgicas regulares.'],
    ['expr', 0.6, 'l', 'Textos espirituais associados a Gertrudes comunicam sua reflexão sobre a oração.'],
  ], 'Oração litúrgica e expressão espiritual.', 'A oração litúrgica e os escritos místicos ocupam lugar central na tradição de Helfta.'),
  'girolamo-emiliani': foundation(
    'Organizou casas de acolhimento para crianças abandonadas.',
    'Participou da fundação dos Clérigos Regulares de Somasca.',
    'Dedicou-se ao cuidado e à educação de órfãos.',
    'Assistência e educação de órfãos.', 'Sua vida religiosa se expressou no acolhimento de crianças e na oração.'),
  'columba-kang': profile([
    ['servir', 0.7, 'm', 'Acolheu missionários e ajudou a sustentar a comunidade católica coreana.'],
    ['inic', 0.6, 'l', 'Assumiu tarefas de catequese e acolhimento num período de perseguição.'],
    ['atuacao', 0.55, 'l', 'Seu serviço de catequista ocorreu em colaboração com a comunidade local.'],
  ], 'Catequese e acolhimento na comunidade.', 'A fé foi transmitida pela catequese e pelo cuidado com a comunidade.'),
}
