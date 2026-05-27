import { Leaf, Mountain, Sparkles, UsersRound } from "lucide-react";
import Container from "./common/Container.jsx";
import Reveal from "./common/Reveal.jsx";
import SectionTitle from "./common/SectionTitle.jsx";
import workspace from "../assets/images/gallery/workspace.webp";
import { brand } from "../data/brand.js";

const highlights = [
  { label: "Cozy Space", icon: Sparkles },
  { label: "Affordable Menu", icon: Leaf },
  { label: "Scenic View", icon: Mountain },
  { label: "Community Friendly", icon: UsersRound },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <SectionTitle
            eyebrow="Tentang OmahKopi"
            title="Tempat pulang sebentar dari ritme yang terlalu ramai."
            description={brand.description}
          />
          <Reveal className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" delay={0.12}>
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-[8px] border border-coffee/10 bg-warm-white p-4 shadow-[0_12px_40px_rgb(31_26_23_/_0.06)]"
                >
                  <Icon className="mb-4 text-olive" size={22} />
                  <p className="text-sm font-bold leading-5 text-dark">{item.label}</p>
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal className="relative" delay={0.16}>
          <div className="overflow-hidden rounded-[8px] shadow-soft">
            <img
              src={workspace}
              alt="Interior OmahKopi yang nyaman untuk bekerja dan berkumpul"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 left-5 right-5 rounded-[8px] border border-warm-white/70 bg-warm-white/90 p-5 shadow-soft backdrop-blur-md sm:left-auto sm:right-8 sm:w-72">
            <p className="font-heading text-2xl font-semibold text-dark">Warm, calm, natural.</p>
            <p className="mt-2 text-sm leading-6 text-dark/66">
              Dirancang untuk ngobrol lama, fokus kerja, dan menikmati kopi tanpa terburu-buru.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
