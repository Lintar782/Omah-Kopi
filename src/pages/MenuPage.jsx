import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Container from "../components/common/Container.jsx";
import Button from "../components/common/Button.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import MenuCard from "../components/MenuCard.jsx";
import { brand } from "../data/brand.js";
import { menuCategories, menuItems, recommendedMenuItems } from "../data/menu.js";

const menuGridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const heroVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

const menuWhatsapp = `${brand.whatsapp.split("?")[0]}?text=Halo%20OmahKopi%2C%20boleh%20minta%20rekomendasi%20menu%3F`;

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMenu = useMemo(() => {
    if (activeCategory === "All") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <section className="bg-cream pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20">
        <Container>
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            <motion.p
              variants={heroVariants}
              className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-olive"
            >
              OmahKopi Menu
            </motion.p>
            <motion.h1
              variants={heroVariants}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-5xl font-semibold leading-tight text-dark sm:text-6xl lg:text-7xl"
            >
              Our Menu
            </motion.h1>
            <motion.p
              variants={heroVariants}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base leading-8 text-dark/68 sm:text-lg"
            >
              Pilihan kopi, non-kopi, dan camilan untuk menemani waktu santaimu di OmahKopi.
            </motion.p>
            <motion.div variants={heroVariants} className="mt-8">
              <Button to="/" variant="ghost">
                <ArrowLeft size={18} />
                Back to Home
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="bg-warm-white py-14 sm:py-16 lg:py-20">
        <Container>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            {menuCategories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold transition ${
                    active
                      ? "bg-coffee text-warm-white shadow-[0_12px_32px_rgb(111_78_55_/_0.22)]"
                      : "border border-dark/10 bg-cream text-dark/72 hover:border-coffee/30 hover:text-dark"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeCategory}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            variants={menuGridVariants}
            initial="hidden"
            animate="show"
          >
            {filteredMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionTitle
            eyebrow="Recommended"
            title="Signature yang paling aman buat mulai."
            description="Beberapa pilihan favorit untuk yang datang pertama kali, kerja sebentar, atau nongkrong bareng komunitas."
          />

          <motion.div
            className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
            variants={menuGridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.16 }}
          >
            {recommendedMenuItems.slice(0, 4).map((item) => (
              <MenuCard key={item.id} item={item} compact />
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="bg-dark py-16 text-warm-white sm:py-20">
        <Container className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-gold">WhatsApp</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              Bingung pilih menu? Tanya rekomendasi kami lewat WhatsApp.
            </h2>
          </div>
          <Button href={menuWhatsapp} target="_blank" rel="noreferrer" variant="light" className="w-full sm:w-auto">
            <MessageCircle size={18} />
            Chat WhatsApp
          </Button>
        </Container>
      </section>
    </motion.main>
  );
}
