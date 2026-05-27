import { CalendarDays, Instagram } from "lucide-react";
import Container from "./common/Container.jsx";
import Button from "./common/Button.jsx";
import Reveal from "./common/Reveal.jsx";
import scenicView from "../assets/images/gallery/scenic-view.webp";
import { brand } from "../data/brand.js";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-dark py-24 text-warm-white sm:py-28">
      <img
        src={scenicView}
        alt="View senja dari OmahKopi"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-dark/66" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Cari tempat ngopi cozy dengan view indah?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-warm-white/78 sm:text-lg">
            Nikmati suasana nyaman di OmahKopi untuk ngobrol, bekerja, atau menutup hari dengan tenang.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={brand.whatsapp} target="_blank" rel="noreferrer" variant="light">
              <CalendarDays size={18} />
              Reservation
            </Button>
            <Button href={brand.instagram} target="_blank" rel="noreferrer" variant="secondary">
              <Instagram size={18} />
              Instagram
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
