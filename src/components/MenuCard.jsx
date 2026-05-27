import { motion } from "framer-motion";
import { Coffee, Sparkles, Utensils } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

const categoryIcons = {
  Coffee,
  "Non Coffee": Coffee,
  Snack: Utensils,
  "Main Course": Utensils,
};

export default function MenuCard({ item, compact = false }) {
  const Icon = categoryIcons[item.category] ?? Coffee;

  return (
    <motion.article
      layout
      variants={cardVariants}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full overflow-hidden rounded-[8px] border border-dark/8 bg-warm-white shadow-[0_12px_42px_rgb(31_26_23_/_0.06)] transition duration-300 md:hover:-translate-y-1 md:hover:shadow-soft"
    >
      <div className="relative overflow-hidden bg-cream">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className={`${compact ? "aspect-[16/10]" : "aspect-[4/3]"} w-full object-cover transition duration-700 group-hover:scale-105`}
            loading="lazy"
          />
        ) : (
          <div
            className={`${compact ? "aspect-[16/10]" : "aspect-[4/3]"} flex w-full items-center justify-center bg-cream`}
            aria-hidden="true"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-warm-white text-olive shadow-[0_10px_28px_rgb(31_26_23_/_0.08)]">
              <Icon size={28} />
            </div>
          </div>
        )}

        {item.isRecommended && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-warm-white/90 px-3 py-1 text-[11px] font-bold uppercase text-coffee shadow-[0_8px_24px_rgb(31_26_23_/_0.10)]">
            <Sparkles size={13} />
            Recommended
          </span>
        )}
      </div>

      <div className={compact ? "p-5" : "p-5 sm:p-6"}>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-olive">{item.category}</p>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-heading text-xl font-semibold leading-7 text-dark">{item.name}</h3>
          <span className="shrink-0 rounded-full bg-soft-green/30 px-3 py-1 text-sm font-bold text-olive">
            {item.price}
          </span>
        </div>
        <p className="mt-3 text-sm leading-7 text-dark/66">{item.description}</p>
      </div>
    </motion.article>
  );
}
