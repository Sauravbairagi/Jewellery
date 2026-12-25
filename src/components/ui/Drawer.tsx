// src/components/ui/Drawer.tsx
"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: "right" | "left";
  children: ReactNode;
  title?: string;
  widthClassName?: string;
}

export default function Drawer({
  open,
  onClose,
  side = "right",
  children,
  title,
  widthClassName = "w-full max-w-md",
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const sideClass = side === "right" ? "right-0" : "left-0";
  const translate = side === "right" ? "translate-x-full" : "-translate-x-full";

  return createPortal(
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={title}>
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />
      <aside
        className={`absolute top-0 ${sideClass} flex h-full ${widthClassName} flex-col bg-[#FAF8F5] shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : translate
        }`}
      >
        {children}
      </aside>
    </div>,
    document.body
  );
}