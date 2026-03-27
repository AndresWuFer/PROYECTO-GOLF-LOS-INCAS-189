import { buildTelUrl, buildWhatsAppUrl } from "../utils/contactLinks";

export function HeroSection({ data }) {
  const { hero, project, contact } = data;
  const whatsappLink = buildWhatsAppUrl(contact.whatsappNumber, contact.whatsappMessage);
  const callLink = buildTelUrl(contact.contactPhone);

  return (
    <section
      id="hero"
      className="hero"
      style={{ backgroundImage: `linear-gradient(115deg, rgba(11, 17, 25, 0.88), rgba(11, 17, 25, 0.42)), url('${hero.backgroundImage}')` }}
    >
      <div className="container hero-content">
        <p className="hero-kicker">{project.shortName}</p>
        <h1>{hero.headline}</h1>
        <p className="hero-subtitle">{hero.subheadline}</p>

        <p className="hero-address">
          <strong>Ubicacion:</strong> {project.summaryAddress}
        </p>

        <ul className="hero-benefits" aria-label="Beneficios principales">
          {hero.quickBenefits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="hero-actions">
          <a className="btn btn--solid btn--large" href="#contacto">
            {hero.ctaPrimary}
          </a>
          <a className="btn btn--outline btn--large" href={whatsappLink} target="_blank" rel="noreferrer">
            {hero.ctaSecondary}
          </a>
          <a className="btn btn--ghost btn--large" href="#recorrido">
            {hero.ctaTertiary}
          </a>
        </div>

        <div className="hero-contact-quick">
          <a href={callLink}>Llamada inmediata</a>
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            Chat por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
