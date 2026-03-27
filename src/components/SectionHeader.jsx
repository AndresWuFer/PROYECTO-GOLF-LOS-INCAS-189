export function SectionHeader({ eyebrow, title, description, centered = false }) {
  return (
    <header className={`section-header ${centered ? "section-header--centered" : ""}`}>
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </header>
  );
}
