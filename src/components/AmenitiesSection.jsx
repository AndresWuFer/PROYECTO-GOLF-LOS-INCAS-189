import { SectionHeader } from "./SectionHeader";

export function AmenitiesSection({ data }) {
  return (
    <section id="areas-sociales" className="section section--dark section--amenities">
      <div className="container">
        <SectionHeader
          eyebrow="Areas sociales y espacios comunes"
          title={data.amenities.title}
          description={data.amenities.text}
          centered
        />

        <div className="amenities-grid">
          {data.amenities.items.map((item, index) => (
            <article
              key={item.code}
              className={`amenity-card reveal-on-scroll ${index % 2 ? "reveal-delay-1" : ""}`}
            >
              <div className={`concept-visual concept-visual--${item.visualTone}`}>
                <span>{item.name}</span>
              </div>
              <div className="amenity-card__body">
                <p className="amenity-code">{item.code}</p>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p className="amenity-finish">
                  <strong>Acabado principal:</strong> {item.finish}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
