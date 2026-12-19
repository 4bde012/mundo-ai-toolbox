"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

type ModalShellProps = {
  children: ReactNode;
  onClose: () => void;
  labelledBy: string;
  className?: string;
};

export function ModalShell({ children, onClose, labelledBy, className }: ModalShellProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[70] flex items-end justify-center bg-ink/65 backdrop-blur-[5px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby={labelledBy} className={cn("animate-modal-in relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[26px] border border-ink/15 bg-paper shadow-[0_30px_100px_rgba(0,0,0,0.3)] sm:rounded-[26px]", className)}>
        <button type="button" onClick={onClose} className="absolute right-4 top-4 z-30 grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white/90 text-ink/50 shadow-sm backdrop-blur transition-colors hover:bg-ink hover:text-white" aria-label="Cerrar ventana">
          <X className="h-4 w-4" />
        </button>
        {children}
      </section>
    </div>
  );
}
