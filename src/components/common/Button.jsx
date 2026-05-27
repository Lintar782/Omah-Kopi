import { Link } from "react-router-dom";

const variants = {
  primary: "bg-coffee text-warm-white shadow-soft hover:bg-dark focus-visible:outline-coffee",
  secondary:
    "border border-warm-white/70 bg-warm-white/12 text-warm-white backdrop-blur-md hover:bg-warm-white hover:text-dark focus-visible:outline-warm-white",
  light: "bg-warm-white text-dark shadow-soft hover:bg-cream focus-visible:outline-warm-white",
  ghost: "border border-coffee/20 bg-transparent text-dark hover:border-coffee hover:bg-cream focus-visible:outline-coffee",
  olive: "bg-olive text-warm-white shadow-soft hover:bg-dark focus-visible:outline-olive",
};

export default function Button({
  children,
  href,
  to,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
