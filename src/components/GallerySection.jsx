import Container from "./common/Container.jsx";
import Reveal from "./common/Reveal.jsx";
import SectionTitle from "./common/SectionTitle.jsx";
import { galleryImages } from "../data/gallery.js";

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-warm-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionTitle
          eyebrow="Gallery"
          title="Ambience yang lebih mudah dirasakan lewat visual."
          description="Dari spot kerja, terrace view, sampai momen komunitas, setiap frame membawa rasa hangat OmahKopi."
          align="center"
        />

        <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 sm:mx-0 sm:block sm:columns-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:columns-3">
          {galleryImages.map((image, index) => (
            <Reveal key={image.label} className="min-w-[82%] snap-start sm:mb-5 sm:min-w-0 sm:break-inside-avoid" delay={index * 0.04}>
              <figure className="group relative overflow-hidden rounded-[8px] bg-cream shadow-[0_12px_40px_rgb(31_26_23_/_0.08)]">
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                    index % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/72 to-transparent p-4 text-sm font-bold text-warm-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                  {image.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
