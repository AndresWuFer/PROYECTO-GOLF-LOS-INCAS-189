import { buildWhatsAppUrl } from "../utils/contactLinks";

export function Footer({ data }) {
  const year = new Date().getFullYear();
  const whatsappLink = buildWhatsAppUrl(
    data.contact.whatsappNumber,
    data.contact.whatsappMessage
  );

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <section>
          <h3>{data.project.shortName}</h3>
          <p>{data.project.address}</p>
          <p>
            Contacto: {data.contact.contactName} | {data.contact.contactPhone}
          </p>
          <p>{data.contact.contactEmail}</p>
          <a className="btn btn--solid" href={whatsappLink} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </section>

        <section>
          <h3>Enlaces rapidos</h3>
          <ul>
            {data.navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Redes sociales</h3>
          <ul>
            {data.social.map((socialItem) => (
              <li key={socialItem.label}>
                <a href={socialItem.href}>{socialItem.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="container footer-bottom">
        <p>Aviso de privacidad | Terminos y condiciones</p>
        <p>
          Copyright {year} {data.project.shortName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
