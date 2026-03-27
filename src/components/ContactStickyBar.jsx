import { buildTelUrl, buildWhatsAppUrl } from "../utils/contactLinks";

export function ContactStickyBar({ data }) {
  const whatsappLink = buildWhatsAppUrl(
    data.contact.whatsappNumber,
    data.contact.whatsappMessage
  );
  const callLink = buildTelUrl(data.contact.contactPhone);

  return (
    <>
      <aside className="sticky-contact" aria-label="Contacto inmediato">
        <p>
          <strong>{data.project.shortName}</strong> | Asesor: {data.contact.contactName}
        </p>
        <div className="sticky-contact__actions">
          <a href={callLink}>Llamada inmediata</a>
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="#contacto">Solicitar informacion</a>
        </div>
      </aside>

      <a
        className="floating-whatsapp"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Abrir WhatsApp"
      >
        WA
      </a>
    </>
  );
}
