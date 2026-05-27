import { MessageCircle, UsersRound } from "lucide-react";
import Container from "./common/Container.jsx";
import Button from "./common/Button.jsx";
import Reveal from "./common/Reveal.jsx";
import community from "../assets/images/gallery/community.webp";
import { brand } from "../data/brand.js";

const eventTypes = ["Study session", "Small meetup", "Creative talk", "Casual meeting"];

export default function CommunitySection() {
  return (
    <section className="bg-olive py-20 text-warm-white sm:py-24 lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <div className="overflow-hidden rounded-[8px] border border-warm-white/15">
            <img
              src={community}
              alt="Komunitas dan teman berkumpul di OmahKopi"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-beige">
            <UsersRound size={16} />
            Community
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Ruang kecil untuk ide, teman, dan komunitas tumbuh.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-warm-white/76 sm:text-lg">
            OmahKopi mendukung pertemuan yang santai: belajar bareng, diskusi komunitas, meeting kecil, atau sekadar merayakan waktu bersama.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {eventTypes.map((item) => (
              <span
                key={item}
                className="rounded-full border border-warm-white/18 bg-warm-white/10 px-4 py-2 text-sm font-semibold text-warm-white/88"
              >
                {item}
              </span>
            ))}
          </div>

          <Button href={brand.whatsapp} target="_blank" rel="noreferrer" variant="light" className="mt-8">
            <MessageCircle size={18} />
            Discuss Your Event
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
