import { SectionHeader } from "./SectionHeader";

export function InvestmentSection({ data }) {
  return (
    <section id="inversion" className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="Propuesta de valor"
          title={data.investment.title}
          description={data.investment.text}
        />

        <div className="investment-layout">
          <div className="investment-points">
            {data.investment.points.map((point) => (
              <article key={point}>
                <h3>{point}</h3>
              </article>
            ))}
          </div>
          <aside className="investment-cta">
            <h3>Solicita asesoria con enfoque patrimonial</h3>
            <p>
              Recibe informacion comercial y acompaniamiento para evaluar esta oportunidad
              de compra con una mirada de largo plazo.
            </p>
            <a className="btn btn--solid btn--large" href="#contacto">
              {data.investment.cta}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
