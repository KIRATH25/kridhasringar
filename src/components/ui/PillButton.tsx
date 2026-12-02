import { clsx } from "clsx";
import { ArrowUpRight } from "./icons";

type Variant = "primary" | "secondary" | "ghost";

type Common = {
  variant?: Variant;
  size?: "md" | "lg";
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

const styles: Record<Variant, { btn: string; circle: string }> = {
  primary: {
    btn: "bg-kumkum text-white shadow-[inset_0_0_0_1px_rgb(232_195_119/0.55)] hover:shadow-[inset_0_0_0_1px_rgb(232_195_119/0.9),0_10px_32px_-6px_rgb(201_149_43/0.65)]",
    circle: "bg-white text-kumkum",
  },
  secondary: {
    btn: "bg-ivory text-ink shadow-[inset_0_0_0_1px_rgb(201_149_43/0.45)] hover:shadow-[inset_0_0_0_1px_rgb(201_149_43/0.9),0_10px_32px_-6px_rgb(201_149_43/0.6)]",
    circle: "bg-gold-light/35 text-kumkum",
  },
  ghost: {
    btn: "bg-white/10 text-white backdrop-blur-md shadow-[inset_0_0_0_1px_rgb(232_195_119/0.5)] hover:bg-white/15",
    circle: "bg-gold-light text-kumkum-dark",
  },
};

export function pillClasses(variant: Variant = "primary", size: "md" | "lg" = "md", className?: string) {
  return clsx(
    "group/pill relative inline-flex items-center gap-3 rounded-full font-display font-semibold tracking-tight transition-[box-shadow,transform,background-color] duration-300 ease-[var(--ease-temple)] active:scale-[0.97] select-none",
    size === "lg" ? "h-14 pl-7 pr-2 text-[17px] md:h-[60px] md:pl-8 md:text-lg" : "h-11 pl-5 pr-1.5 text-[15px]",
    styles[variant].btn,
    className,
  );
}

function Circle({ variant = "primary", size = "md", icon }: { variant?: Variant; size?: "md" | "lg"; icon?: React.ReactNode }) {
  return (
    <span
      className={clsx(
        "grid place-items-center rounded-full transition-transform duration-300 ease-[var(--ease-temple)] group-hover/pill:rotate-45",
        size === "lg" ? "h-10 w-10 md:h-11 md:w-11" : "h-8 w-8",
        styles[variant].circle,
      )}
    >
      {icon ?? <ArrowUpRight className={size === "lg" ? "h-[18px] w-[18px]" : "h-4 w-4"} />}
    </span>
  );
}

export function PillLink({ href, variant = "primary", size = "md", icon, className, children, ...rest }: Common & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} className={pillClasses(variant, size, className)} {...rest}>
      <span>{children}</span>
      <Circle variant={variant} size={size} icon={icon} />
    </a>
  );
}

export function PillButton({ variant = "primary", size = "md", icon, className, children, ...rest }: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={pillClasses(variant, size, className)} {...rest}>
      <span>{children}</span>
      <Circle variant={variant} size={size} icon={icon} />
    </button>
  );
}
