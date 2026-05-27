import { ArrowRight, Coffee } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./common/Container.jsx";
import Button from "./common/Button.jsx";
import Reveal from "./common/Reveal.jsx";
import SectionTitle from "./common/SectionTitle.jsx";
import { recommendedMenuItems } from "../data/menu.js";

export default function MenuSection() {
  return (
    <section id="menu" className="bg-cream py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionTitle
            eyebrow="Signature Menu"
            title="Pilihan favorit untuk nemenin obrolan panjang."
            description="Kurasi menu dibuat ringkas supaya pengunjung cepat menemukan rasa yang cocok."
          />
          <Reveal delay={0.12}>
            <Button to="/menu" variant="ghost" className="w-full sm:w-auto">
              <Coffee size={18} />
              View Full Menu
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedMenuItems.slice(0, 4).map((item, index) => (
            <Reveal key={item.name} delay={index * 0.06}>
              <article className="group h-full overflow-hidden rounded-[8px] border border-dark/8 bg-warm-white shadow-[0_12px_40px_rgb(31_26_23_/_0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                {item.image && (
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading text-xl font-semibold leading-7 text-dark">{item.name}</h3>
                    <span className="rounded-full bg-soft-green/30 px-3 py-1 text-sm font-bold text-olive">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-dark/66">{item.description}</p>
                  <Link
                    to="/menu"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-coffee transition hover:text-olive"
                  >
                    Lihat detail menu
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
