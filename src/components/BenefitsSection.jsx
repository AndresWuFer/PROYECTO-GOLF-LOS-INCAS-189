import { IconBadge } from "./IconBadge";
import { SectionHeader } from "./SectionHeader";

export function BenefitsSection({ data }) {
  return (
    <section id="beneficios" className="section section--dark">
      <div className="container">
        <SectionHeader
          eyebrow="Beneficios y diferenciales"
          title="Una propuesta residencial premium con ventajas competitivas reales"
          description="Cada aspecto de Golf Los Incas ha sido concebido para ofrecer valor comercial, experiencia de vida y potencial de inversion."
          centered
        />

        <div className="benefits-grid">
          {data.benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <IconBadge name={benefit.icon} />
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
