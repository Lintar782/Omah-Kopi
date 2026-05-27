import Reveal from "./Reveal.jsx";

export default function SectionTitle({ eyebrow, title, description, align = "left", className = "" }) {
  const centered = align === "center";

  return (
    <Reveal
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-olive">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-semibold leading-tight text-dark sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-8 text-dark/68 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
