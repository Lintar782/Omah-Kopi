import { Clock, Instagram, MapPin, MessageCircle, Navigation } from "lucide-react";
import Container from "./common/Container.jsx";
import Button from "./common/Button.jsx";
import Reveal from "./common/Reveal.jsx";
import SectionTitle from "./common/SectionTitle.jsx";
import { brand } from "../data/brand.js";

export default function LocationSection() {
  return (
    <section id="location" className="bg-cream py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              eyebrow="Location"
              title="Datang saat butuh tempat yang nyaman untuk berhenti sebentar."
              description="Akses lokasi, reservasi, dan update ambience tersedia langsung dari tombol utama."
            />

            <Reveal className="mt-8 space-y-4" delay={0.1}>
              <div className="flex gap-4 rounded-[8px] border border-dark/8 bg-warm-white p-5">
                <MapPin className="mt-1 shrink-0 text-olive" size={22} />
                <div>
                  <p className="font-bold text-dark">Alamat</p>
                  <p className="mt-1 text-sm leading-6 text-dark/66">{brand.address}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-[8px] border border-dark/8 bg-warm-white p-5">
                <Clock className="mt-1 shrink-0 text-olive" size={22} />
                <div>
                  <p className="font-bold text-dark">Jam Buka</p>
                  <p className="mt-1 text-sm leading-6 text-dark/66">{brand.hours}</p>
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-6 grid gap-3 sm:grid-cols-3" delay={0.16}>
              <Button href={brand.maps} target="_blank" rel="noreferrer" variant="primary" className="w-full">
                <Navigation size={18} />
                Maps
              </Button>
              <Button href={brand.whatsapp} target="_blank" rel="noreferrer" variant="olive" className="w-full">
                <MessageCircle size={18} />
                WhatsApp
              </Button>
              <Button href={brand.instagram} target="_blank" rel="noreferrer" variant="ghost" className="w-full">
                <Instagram size={18} />
                Instagram
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-[8px] border border-dark/10 bg-warm-white shadow-soft">
              <iframe
                title="Google Maps lokasi OmahKopi"
                src={brand.mapsEmbed}
                className="h-[420px] w-full border-0 lg:h-[520px]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
