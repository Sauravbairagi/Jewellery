// src/components/ui/Badge.tsx
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "gold" | "dark" | "light" | "outline";
  className?: string;
}

const tones = {
  gold: "bg-[#B89758] text-white",
  dark: "bg-[#141414] text-[#FAF8F5]",
  light: "bg-[#FAF8F5] text-[#141414] border border-[#141414]/10",
  outline: "border border-[#B89758] text-[#B89758]",
};

export default function Badge({ children, tone = "gold", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}