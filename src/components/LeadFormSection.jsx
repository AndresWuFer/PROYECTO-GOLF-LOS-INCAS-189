import { useMemo, useState } from "react";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/contactLinks";
import { SectionHeader } from "./SectionHeader";

const initialFormState = {
  fullName: "",
  phone: "",
  email: "",
  interest: "",
  message: "",
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) errors.fullName = "Ingresa tu nombre completo.";
  if (!values.phone.trim()) errors.phone = "Ingresa tu telefono.";
  if (!values.email.trim()) {
    errors.email = "Ingresa tu correo.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Ingresa un correo valido.";
  }
  if (!values.interest) errors.interest = "Selecciona tu interes.";

  return errors;
}

export function LeadFormSection({ data }) {
  const [formValues, setFormValues] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const whatsappLink = useMemo(
    () => buildWhatsAppUrl(data.contact.whatsappNumber, data.contact.whatsappMessage),
    [data.contact.whatsappNumber, data.contact.whatsappMessage]
  );
  const callLink = useMemo(() => buildTelUrl(data.contact.contactPhone), [data.contact.contactPhone]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setIsSubmitted(true);
    setFormValues(initialFormState);
  };

  return (
    <section id="contacto" className="section section--contact">
      <div className="container">
        <SectionHeader
          eyebrow="Formulario de captacion"
          title="Solicita informacion personalizada de Golf Los Incas"
          description="Dejanos tus datos y un asesor te contactara para brindarte informacion personalizada del proyecto."
        />

        <div className="lead-layout">
          <form className="lead-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="fullName">
              Nombre completo
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formValues.fullName}
                onChange={handleChange}
                placeholder="Ejemplo: Maria Fernanda Lopez"
              />
              {errors.fullName ? <span className="error-text">{errors.fullName}</span> : null}
            </label>

            <label htmlFor="phone">
              Telefono
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formValues.phone}
                onChange={handleChange}
                placeholder="Ejemplo: +51 999 999 999"
              />
              {errors.phone ? <span className="error-text">{errors.phone}</span> : null}
            </label>

            <label htmlFor="email">
              Correo electronico
              <input
                id="email"
                name="email"
                type="email"
                value={formValues.email}
                onChange={handleChange}
                placeholder="Ejemplo: correo@dominio.com"
              />
              {errors.email ? <span className="error-text">{errors.email}</span> : null}
            </label>

            <label htmlFor="interest">
              Interes principal
              <select id="interest" name="interest" value={formValues.interest} onChange={handleChange}>
                <option value="">Selecciona una opcion</option>
                <option value="vivir">Quiero vivir en el proyecto</option>
                <option value="invertir">Quiero invertir</option>
                <option value="agendar">Quiero agendar una visita</option>
              </select>
              {errors.interest ? <span className="error-text">{errors.interest}</span> : null}
            </label>

            <label htmlFor="message">
              Mensaje
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formValues.message}
                onChange={handleChange}
                placeholder="Cuantos dormitorios buscas, rango de inversion, fecha estimada de compra, etc."
              />
            </label>

            <button className="btn btn--solid btn--large" type="submit">
              Enviar solicitud
            </button>

            {isSubmitted ? (
              <p className="success-text">
                Gracias por tu interes. Un asesor te contactara muy pronto para compartir
                informacion del proyecto.
              </p>
            ) : null}
          </form>

          <aside className="quick-contact">
            <h3>Contacto inmediato</h3>
            <p>
              Asesor: <strong>{data.contact.contactName}</strong>
            </p>
            <p>{data.contact.projectAddress}</p>
            <div className="cta-col">
              <a className="btn btn--outline" href={whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp directo
              </a>
              <a className="btn btn--outline" href={callLink}>
                Llamar ahora
              </a>
              <a className="btn btn--outline" href={`mailto:${data.contact.contactEmail}`}>
                Enviar correo
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
