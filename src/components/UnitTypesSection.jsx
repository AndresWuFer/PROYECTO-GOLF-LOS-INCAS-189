import { useMemo, useState } from "react";
import { buildWhatsAppUrl } from "../utils/contactLinks";
import { SectionHeader } from "./SectionHeader";

const FILTER_OPTIONS = ["Todas", "1D", "2D", "3D", "4D"];

function bedroomLabel(value) {
  return value === 1 ? "1 dormitorio" : `${value} dormitorios`;
}

export function UnitTypesSection({ data }) {
  const [activeFilter, setActiveFilter] = useState("Todas");

  const filteredItems = useMemo(() => {
    if (activeFilter === "Todas") return data.unitTypes.items;
    const bedrooms = Number(activeFilter.replace("D", ""));
    return data.unitTypes.items.filter((item) => item.bedrooms === bedrooms);
  }, [activeFilter, data.unitTypes.items]);

  return (
    <section id="tipologias" className="section section--light section--unit-types">
      <div className="container">
        <SectionHeader
          eyebrow="Tipologias de departamentos"
          title={data.unitTypes.title}
          description={data.unitTypes.text}
        />

        <div className="unit-filter" role="tablist" aria-label="Filtro de tipologias">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={activeFilter === option ? "is-active" : ""}
              onClick={() => setActiveFilter(option)}
              aria-pressed={activeFilter === option}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="unit-grid">
          {filteredItems.map((unit) => {
            const message = `Hola, deseo informacion de la tipologia ${unit.code} (${unit.area}) del proyecto Golf Los Incas.`;
            const url = buildWhatsAppUrl(data.contact.whatsappNumber, message);

            return (
              <article key={unit.code} className="unit-card reveal-on-scroll">
                <div className="unit-blueprint" aria-hidden="true">
                  <span>{unit.code}</span>
                  <small>{unit.area}</small>
                </div>
                <div className="unit-content">
                  <h3>{unit.code}</h3>
                  <p className="unit-meta">
                    {unit.area} | {bedroomLabel(unit.bedrooms)}
                  </p>
                  <p>{unit.description}</p>
                  <a className="btn btn--outline" href={url} target="_blank" rel="noreferrer">
                    {data.unitTypes.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
