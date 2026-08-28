import { Link } from "@/i18n/navigation";
import { cx } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "on-dark";
type Size = "sm" | "md" | "lg";

type Common = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-ics-green text-ics-black hover:bg-ics-green-bright shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]",
  secondary:
    "bg-transparent text-ics-black shadow-[inset_0_0_0_1px_var(--ics-black)] hover:bg-ics-black hover:text-white",
  ghost: "bg-transparent text-ics-black hover:text-ics-green",
  "on-dark":
    "bg-transparent text-ics-paper shadow-[inset_0_0_0_1px_rgba(244,246,244,0.35)] hover:border-white hover:bg-white/5 hover:shadow-[inset_0_0_0_1px_rgba(244,246,244,0.7)]",
};

function classes(variant: Variant, size: Size, className?: string) {
  return cx(
    "clip-cut-sm inline-flex items-center justify-center gap-2 font-display font-medium tracking-wide transition-colors duration-200",
    "disabled:pointer-events-none disabled:opacity-50",
    sizes[size],
    variants[variant],
    className,
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  ...props
}: Common &
  Omit<React.ComponentProps<typeof Link>, "className" | "href"> & {
    href: React.ComponentProps<typeof Link>["href"];
  }) {
  return (
    <Link href={href} className={classes(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
