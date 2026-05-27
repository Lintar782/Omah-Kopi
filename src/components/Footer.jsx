import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./common/Container.jsx";
import { brand } from "../data/brand.js";

const footerLinks = [
  { label: "Experience", to: "/#experience" },
  { label: "Menu", to: "/menu" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Location", to: "/#location" },
];

export default function Footer() {
  return (
    <footer className="bg-dark py-10 text-warm-white">
      <Container>
        <div className="grid gap-8 border-t border-warm-white/12 pt-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link to="/#home" className="font-heading text-2xl font-semibold">
              {brand.name}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-7 text-warm-white/62">{brand.tagline}</p>
          </div>

          <nav className="grid grid-cols-2 gap-3 text-sm font-semibold text-warm-white/68 sm:flex sm:flex-wrap lg:grid lg:grid-cols-2">
            {footerLinks.map((item) => (
              <Link key={item.to} to={item.to} className="transition hover:text-muted-gold">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm text-warm-white/68">
            <a href={brand.maps} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-muted-gold">
              <MapPin size={17} />
              {brand.address}
            </a>
            <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-muted-gold">
              <MessageCircle size={17} />
              WhatsApp Reservation
            </a>
            <a href={brand.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-muted-gold">
              <Instagram size={17} />
              Instagram
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-warm-white/42">
          © {new Date().getFullYear()} OmahKopi. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
