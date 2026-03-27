import { useState } from "react";
import { SectionHeader } from "./SectionHeader";

export function TourSection({ data }) {
  const [index, setIndex] = useState(0);
  const slides = data.tour.slides;
  const currentSlide = slides[index];

  const goPrev = () => setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goNext = () => setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <section id="recorrido" className="section section--light">
      <div className="container">
        <SectionHeader
          eyebrow="Recorrido del proyecto"
          title={data.tour.title}
          description={data.tour.text}
          centered
        />

        <div className="tour-layout">
          <article className="video-card">
            <div className="video-wrapper">
              <iframe
                src={data.tour.videoEmbedUrl}
                title="Video del proyecto"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="placeholder-note">
              Placeholder listo para video final o recorrido virtual del proyecto.
            </p>
          </article>

          <article className="slider-card" aria-label="Slider del proyecto">
            <img src={currentSlide.src} alt={currentSlide.alt} loading="lazy" />
            <div className="slider-controls">
              <button type="button" onClick={goPrev} aria-label="Imagen anterior">
                Anterior
              </button>
              <span>
                {index + 1}/{slides.length}
              </span>
              <button type="button" onClick={goNext} aria-label="Imagen siguiente">
                Siguiente
              </button>
            </div>
          </article>
        </div>

        <div className="cta-row cta-row--center">
          {data.tour.ctas.map((cta) => (
            <a key={cta} className="btn btn--outline" href="#contacto">
              {cta}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
