import { SectionHeader } from "./SectionHeader";

export function TestimonialsOrTrustSection({ data }) {
  return (
    <section className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="Bloque de confianza"
          title={data.trust.title}
          description="Una experiencia comercial enfocada en claridad, acompanamiento y resultados."
          centered
        />

        <div className="trust-grid">
          {data.trust.cards.map((card) => (
            <article key={card.title} className="trust-card">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
