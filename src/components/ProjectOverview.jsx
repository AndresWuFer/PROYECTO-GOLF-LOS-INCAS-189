import { SectionHeader } from "./SectionHeader";

export function ProjectOverview({ data }) {
  return (
    <section id="proyecto" className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="Sobre el proyecto"
          title={data.project.name}
          description={data.overview.intro}
        />

        <div className="overview-layout">
          <div className="overview-copy">
            <p>{data.overview.secondary}</p>
            <p>
              <strong>Enfoque:</strong> {data.project.focus}
            </p>
            <p>
              <strong>Segmento objetivo:</strong> {data.project.target}
            </p>
          </div>

          <div className="overview-stats" role="list" aria-label="Datos generales del proyecto">
            {data.overview.stats.map((item) => (
              <article key={item.label} className="stat-card" role="listitem">
                <p>{item.label}</p>
                <h3>{item.value}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
