import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "accent" | "secondary" | "quiet" | "danger" | "onNavy";
type ButtonSize = "sm" | "md" | "lg";

type ButtonLook = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper hover:bg-ink/85",
  accent: "bg-seal text-paper hover:bg-seal/88",
  secondary: "bg-paper text-ink ring-1 ring-inset ring-line-strong hover:bg-mist",
  quiet: "text-slate hover:bg-mist hover:text-ink",
  onNavy: "text-white ring-1 ring-inset ring-white/35 hover:bg-white/10",
  danger: "bg-paper text-stop ring-1 ring-inset ring-stop/35 hover:bg-stop-soft",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 px-3 text-sm",
  md: "h-11 gap-2 px-4.5 text-sm",
  lg: "h-12 gap-2 px-5 text-base",
};

function buttonClass({ variant = "primary", size = "md" }: ButtonLook, className?: string) {
  return clsx(
    "inline-flex shrink-0 items-center justify-center rounded-control whitespace-nowrap",
    "transition-[background-color,color,scale] duration-200 ease-settle active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-45",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function Button({
  variant,
  size,
  icon,
  className,
  children,
  busy = false,
  disabled,
  ...props
}: ComponentProps<"button"> & ButtonLook & { busy?: boolean }) {
  return (
    <button
      type="button"
      className={buttonClass({ variant, size }, className)}
      disabled={disabled || busy}
      aria-busy={busy}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  icon,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & ButtonLook) {
  return (
    <Link className={buttonClass({ variant, size }, className)} {...props}>
      {icon}
      {children}
    </Link>
  );
}
