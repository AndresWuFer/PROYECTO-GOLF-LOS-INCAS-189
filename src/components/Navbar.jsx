import { useEffect, useState } from "react";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/contactLinks";

export function Navbar({ data }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappLink = buildWhatsAppUrl(
    data.contact.whatsappNumber,
    data.contact.whatsappMessage
  );
  const callLink = buildTelUrl(data.contact.contactPhone);

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="brand" aria-label="Ir al inicio">
          <span className="brand-label">Golf Los Incas</span>
          <small>Residencial Premium</small>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="main-menu"
          aria-label="Abrir menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-menu" className={`menu ${isOpen ? "menu--open" : ""}`}>
          {data.navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          ))}
          <div className="menu-actions">
            <a className="btn btn--ghost" href={callLink}>
              Llamar ahora
            </a>
            <a className="btn btn--solid" href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
