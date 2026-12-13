type Props = {
  id: string
  kicker: string
  title: string
  intro?: string
  children: React.ReactNode
}

export function Section({ id, kicker, title, intro, children }: Props) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section__head reveal">
          <span className="section__kicker mono">{kicker}</span>
          <h2 className="section__title">{title}</h2>
          {intro && <p className="section__intro">{intro}</p>}
        </header>
        <div className="reveal">{children}</div>
      </div>
    </section>
  )
}
