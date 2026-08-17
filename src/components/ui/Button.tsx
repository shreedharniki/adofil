import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  icon?: boolean;
  variant?: ButtonVariant;
  className?: string;
}

const variants = {
  primary:
    "bg-[#5DA9D6] text-[#0F172A] hover:bg-[#4A99C8] shadow-[0_10px_30px_rgba(0,153,216,0.25)]",

  secondary:
    "bg-white text-slate-900 hover:bg-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.15)]",

  outline:
    "border border-white text-white bg-transparent hover:bg-white hover:text-slate-900",
};

export default function Button({
  children,
  href,
  icon = false,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-3 rounded-[20px] h-[72px] min-w-[250px] px-10 text-[30px] font-semibold transition-all duration-300 hover:-translate-y-1",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {icon && <ArrowRight size={22} />}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
      {icon && <ArrowRight size={22} />}
    </button>
  );
}