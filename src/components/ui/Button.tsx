import type { MouseEventHandler, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppLink } from "./AppLink";

export type ButtonVariant = "primary" | "outline" | "light" | "teal";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  leftIcon?: ReactNode;
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-ink hover:brightness-95 hover:-translate-y-0.5 hover:shadow-card",
  teal:
    "bg-teal text-white hover:bg-ocean",
  outline:
    "border-2 border-teal text-teal hover:bg-teal hover:text-white",
  light:
    "border-2 border-white text-white hover:bg-white hover:text-ocean",
};

const baseClasses =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-brand border-2 border-transparent px-[26px] py-3.5 text-[0.95rem] leading-[1.2] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function Button({
  children,
  variant = "primary",
  href,
  leftIcon,
  showArrow = false,
  className,
  type = "button",
  disabled = false,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(baseClasses, variantClasses[variant], className);
  const content = (
    <>
      {leftIcon}
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <AppLink
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {content}
      </AppLink>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
