import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Container from "./common/Container.jsx";
import Button from "./common/Button.jsx";
import { brand } from "../data/brand.js";

const navItems = [
  { label: "Home", to: "/#home" },
  { label: "Experience", to: "/#experience" },
  { label: "Menu", to: "/menu" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Location", to: "/#location" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const lightHeader = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <Container
        className={`rounded-full border transition duration-300 ${
          lightHeader
            ? "border-warm-white/20 bg-dark/10 text-warm-white backdrop-blur-sm"
            : "border-dark/10 bg-warm-white/88 shadow-soft backdrop-blur-xl"
        }`}
      >
        <nav className="flex h-16 items-center justify-between">
          <Link
            to="/#home"
            className={`font-heading text-xl font-semibold ${lightHeader ? "text-warm-white" : "text-dark"}`}
            onClick={() => setOpen(false)}
          >
            {brand.name}
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const active = item.to === pathname;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-semibold transition hover:text-muted-gold ${
                    active && !lightHeader
                      ? "text-coffee"
                      : lightHeader
                        ? "text-warm-white/82"
                        : "text-dark/72"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <Button href={brand.whatsapp} target="_blank" rel="noreferrer" variant={lightHeader ? "light" : "primary"}>
              <CalendarDays size={17} />
              Reservasi
            </Button>
          </div>

          <button
            className={`inline-flex size-11 items-center justify-center rounded-full border transition lg:hidden ${
              lightHeader
                ? "border-warm-white/30 text-warm-white hover:bg-warm-white/15"
                : "border-dark/10 text-dark hover:bg-cream"
            }`}
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mx-3 mt-3 overflow-hidden rounded-[8px] border border-dark/10 bg-warm-white shadow-soft lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex flex-col p-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-[8px] px-4 py-3 text-sm font-semibold text-dark/75 transition hover:bg-cream hover:text-dark"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href={brand.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                <CalendarDays size={17} />
                Reservasi WhatsApp
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
