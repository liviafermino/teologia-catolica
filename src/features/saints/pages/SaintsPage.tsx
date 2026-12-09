import { SAINTS } from '../data/saints'

type SaintsPageProps = { saintId?: string }

const alphabetizedSaints = [...SAINTS].sort((a, b) =>
  a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }),
)

export default function SaintsPage({ saintId }: SaintsPageProps) {
  const saint = saintId ? SAINTS.find((item) => item.id === saintId) : undefined

  if (saintId) {
    if (!saint) {
      return (
        <main className="page saint-profile">
          <a className="saint-profile__back" href="#/santos">← Voltar aos santos</a>
          <h1>Santo não encontrado</h1>
        </main>
      )
    }

    return (
      <main className="page saint-profile">
        <a className="saint-profile__back" href="#/santos">← Voltar aos santos</a>
        <header className="page__head">
          <h1>{saint.name}</h1>
          <p className="hero__sub">{saint.dates}</p>
          <p className="saint-profile__tag">{saint.tag}</p>
          <p className="sd__status">Status eclesial: {saint.ecclesialStatus ?? 'Santo(a) canonizado(a)'}{saint.statusVerified && <> · verificado em {saint.statusVerified}</>}</p>
        </header>

        <section className="saint-profile__section">
          <h2>Vida</h2>
          <p>{saint.life}</p>
        </section>
        <section className="saint-profile__section">
          <h2>Como se relacionava com Deus</h2>
          <p>{saint.god}</p>
          <p className="sd__trait"><em>Traço espiritual:</em> {saint.trait}</p>
        </section>
        <section className="saint-profile__section">
          <h2>Aspectos documentados</h2>
          <div className="sd__table">
            {saint.evid.map(([aspect, level, description]) => (
              <div key={aspect}><strong>{aspect}</strong><small>{level}</small><span>{description}</span></div>
            ))}
          </div>
        </section>
        <section className="saint-profile__section">
          <h2>Limites do perfil</h2>
          <p>{saint.limits}</p>
        </section>
        <aside className="sd__ask"><small>Para refletir</small><p>{saint.growth}</p></aside>
        <p className="note">Fontes para leitura: {saint.sources}</p>
        {saint.statusSource && <p className="note">Fonte do status eclesial: {saint.statusSource}</p>}
      </main>
    )
  }

  return (
    <main className="page saints-directory">
      <h1 className="saints-directory__title">Santos e santas</h1>
      <div className="saints-directory__grid">
        {alphabetizedSaints.map((item) => (
          <a className="saints-directory__link" href={`#/santos/${item.id}`} key={item.id} aria-label={`Conheça ${item.name}`}>
            <img src={`/images/santos/${item.id}.jpg`} alt={item.name} loading="lazy" style={{ objectPosition: item.pos }} />
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    </main>
  )
}
