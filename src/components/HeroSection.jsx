import { motion } from "framer-motion";
import { ArrowDown, CalendarDays, Coffee } from "lucide-react";
import Container from "./common/Container.jsx";
import Button from "./common/Button.jsx";
import heroTerrace from "../assets/images/hero-terrace.webp";
import { brand } from "../data/brand.js";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[88svh] overflow-hidden bg-dark text-warm-white">
      <motion.img
        src={heroTerrace}
        alt="Teras OmahKopi dengan ambience cozy dan view hijau"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.04 }}
        animate={{ scale: 1.12 }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/82 via-dark/48 to-dark/22" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/72 via-transparent to-dark/30" />

      <Container className="relative flex min-h-[88svh] items-end pb-14 pt-32 sm:pb-20 lg:pb-20">
        <div className="max-w-3xl">
          <motion.p
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-warm-white/25 bg-warm-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] backdrop-blur-md"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Coffee size={15} />
            Cozy coffee space
          </motion.p>
          <motion.h1
            className="font-heading text-5xl font-semibold leading-[0.98] text-balance sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            OmahKopi
          </motion.h1>
          <motion.p
            className="mt-5 max-w-2xl text-base leading-8 text-warm-white/82 sm:text-lg"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {brand.tagline}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button href="#menu" variant="light">
              <Coffee size={18} />
              Explore Menu
            </Button>
            <Button href={brand.whatsapp} target="_blank" rel="noreferrer" variant="secondary">
              <CalendarDays size={18} />
              Reservation WhatsApp
            </Button>
          </motion.div>
        </div>

        <a
          href="#about"
          aria-label="Scroll ke bagian about"
          className="absolute bottom-5 right-5 hidden size-12 items-center justify-center rounded-full border border-warm-white/30 bg-warm-white/10 text-warm-white backdrop-blur-md transition hover:bg-warm-white hover:text-dark sm:flex"
        >
          <ArrowDown size={18} />
        </a>
      </Container>
    </section>
  );
}
