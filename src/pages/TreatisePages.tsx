import TreatisePage, { type Treatise, type TreatiseMeta } from '../components/TreatisePage'
import cristologia from '../data/treatises/cristologia.json'
import mariologia from '../data/treatises/mariologia.json'
import angelologia from '../data/treatises/angelologia.json'
import escatologia from '../data/treatises/escatologia.json'

// O texto de cada tratado vem de src/data/treatises/*.json (extraído dos PDFs de estudo).
const as = (d: unknown) => d as Treatise
const page = (data: unknown, meta: TreatiseMeta) => () => <TreatisePage data={as(data)} meta={meta} />

export const CristologiaPage = page(cristologia, {
  kicker: 'Cristologia', title: 'Cristologia', subtitle: 'Tratado sobre o Mistério de Jesus Cristo, Verdadeiro Deus e Verdadeiro Homem',
  epigraph: '«Ele é a imagem do Deus invisível, o primogênito de toda criatura.» — Cl 1,15',
  intro: 'Segundo a Sagrada Escritura, a Tradição, os Padres e Doutores, os Concílios, o Catecismo da Igreja Católica e o Concílio Vaticano II.',
})
export const MariologiaPage = page(mariologia, {
  kicker: 'Mariologia', title: 'Mariologia Católica', subtitle: 'Maria no mistério de Cristo e da Igreja',
  intro: 'A Mariologia é intrinsecamente cristológica, trinitária e eclesial: Maria não constitui um centro paralelo ao de Cristo. As afirmações distinguem dogma, doutrina, opinião teológica e tradição devocional.',
})
export const AngelologiaPage = page(angelologia, {
  kicker: 'Angelologia e Demonologia', title: 'Angelologia e Demonologia', subtitle: 'Tratado sobre os espíritos bons e maus segundo a Sagrada Escritura, a Tradição, o Magistério e os Doutores da Igreja',
  epigraph: 'Sacra Scriptura · Traditio · Magisterium',
  intro: 'Dos anjos como verdade de fé ao drama da queda, da luta espiritual e da derrota final do Adversário em Cristo.',
})
export const EscatologiaPage = page(escatologia, {
  kicker: 'Escatologia', title: 'Escatologia', subtitle: 'Tratado sobre as Realidades Últimas: Morte, Juízo, Céu, Purgatório, Inferno e Ressurreição',
  epigraph: '«Eis que faço novas todas as coisas.» — Ap 21,5',
  intro: 'Segundo a Sagrada Escritura, a Tradição, os Padres e Doutores, os Concílios, o Catecismo da Igreja Católica e o Concílio Vaticano II.',
})
