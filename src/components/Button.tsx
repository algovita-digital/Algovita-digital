import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  variant?: "filled" | "ghost" | "primary" | "secondary";
  size?: "sm" | "md";
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

const variants = {
  // Filled CTA: black fill, white text, 40px radius (DESIGN.md)
  filled:
    "rounded-card-lg border-carbon bg-carbon text-paper-white hover:bg-paper-white hover:text-carbon",
  // Outlined ghost: white fill, black text, pill radius
  ghost:
    "rounded-pill border-carbon bg-paper-white text-carbon hover:bg-carbon hover:text-paper-white",
  primary:
    "rounded-pill border-sunburst bg-sunburst text-carbon shadow-md hover:bg-sunburst/90 hover:shadow-lg",
  secondary:
    "rounded-pill border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50",
};

const sizes = {
  sm: "px-4 py-[15px] text-[13px]",
  md: "px-6 py-4 text-sm",
};

export default function Button({
  href,
  variant = "ghost",
  size = "md",
  icon,
  className = "",
  children,
}: ButtonProps) {
  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`motion-press inline-flex items-center justify-center gap-2 border font-bold leading-none tracking-[0.032em] transition-[background-color,border-color,color,box-shadow,translate] duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon}
    </a>
  );
}
