import { buildWhatsAppUrl } from "../utils/contactLinks";
import { SectionHeader } from "./SectionHeader";

export function LocationSection({ data }) {
  const whatsappLink = buildWhatsAppUrl(
    data.contact.whatsappNumber,
    data.contact.whatsappMessage
  );

  return (
    <section id="ubicacion" className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="Ubicacion"
          title={data.location.title}
          description={data.location.text}
        />

        <div className="location-layout">
          <div className="location-copy">
            <img src={data.location.visualImage} alt="Mapa de ubicacion del proyecto" loading="lazy" />
            <ul>
              {data.location.nearby.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cta-row">
              <a className="btn btn--solid" href="#contacto">
                {data.location.ctaPrimary}
              </a>
              <a className="btn btn--outline" href={whatsappLink} target="_blank" rel="noreferrer">
                {data.location.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="map-card">
            <iframe
              title="Mapa de Golf Los Incas"
              src={data.location.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
