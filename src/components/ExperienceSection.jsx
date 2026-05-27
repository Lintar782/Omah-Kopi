import { motion } from "framer-motion";
import Container from "./common/Container.jsx";
import SectionTitle from "./common/SectionTitle.jsx";
import { experiences } from "../data/experiences.js";

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-warm-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionTitle
          eyebrow="Experience"
          title="Datang untuk kopi, tinggal lebih lama karena suasananya."
          description="Setiap sudut dibuat sederhana, nyaman, dan cukup fleksibel untuk berbagai cara menikmati waktu."
          align="center"
        />

        <motion.div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {experiences.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="rounded-[8px] border border-dark/8 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-olive/25 hover:bg-warm-white hover:shadow-soft"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-8 inline-flex size-12 items-center justify-center rounded-full bg-olive text-warm-white">
                  <Icon size={22} />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-dark/68">{item.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
