import { SectionHeader } from "./SectionHeader";

export function MasterPlanSection({ data }) {
  const { masterPlan } = data;

  return (
    <section id="master-plan" className="section section--light section--master-plan">
      <div className="container">
        <SectionHeader
          eyebrow="Planta general del proyecto"
          title={masterPlan.title}
          description={masterPlan.text}
        />

        <div className="master-plan-layout">
          <article className="master-plan-visual reveal-on-scroll">
            <img src={masterPlan.image} alt={masterPlan.imageAlt} loading="lazy" />
          </article>

          <aside className="master-plan-content reveal-on-scroll reveal-delay-1">
            <h3>Planificacion residencial de gran escala</h3>
            <p>
              La composicion urbana de Golf Los Incas integra torres, recorridos y
              espacios comunes con una logica armonica para un estilo de vida moderno.
            </p>
            <ul>
              {masterPlan.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <a className="btn btn--solid" href="#contacto">
              {masterPlan.cta}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
