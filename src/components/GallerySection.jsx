import { SectionHeader } from "./SectionHeader";

export function GallerySection({ data }) {
  return (
    <section id="galeria" className="section section--dark">
      <div className="container">
        <SectionHeader
          eyebrow="Galeria"
          title={data.gallery.title}
          description={data.gallery.text}
          centered
        />

        <div className="gallery-grid">
          {data.gallery.images.map((image, index) => (
            <figure
              key={image.src}
              className={`gallery-item ${index % 5 === 0 ? "gallery-item--wide" : ""}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
