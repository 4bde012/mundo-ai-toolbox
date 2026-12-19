"use client";

import { useState } from "react";
import { ArrowUpRight, Bookmark, Menu, Search, Sparkles, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { cn } from "@/lib/cn";

type SiteHeaderProps = {
  onSearch: () => void;
  onHistory: () => void;
  onCreate: () => void;
  savedCount: number;
  historyCount: number;
};

const links = [
  { label: "Herramientas", href: "#herramientas" },
  { label: "Biblioteca", href: "#biblioteca" },
  { label: "Guías IA", href: "#guias" },
];

export function SiteHeader({ onSearch, onHistory, onCreate, savedCount, historyCount }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const count = savedCount + historyCount;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="Mundo AI Toolbox, ir al inicio" onClick={() => setMenuOpen(false)}>
          <Brand />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link text-[13px] font-semibold text-ink/65 transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <button type="button" onClick={onSearch} className="icon-button" aria-label="Buscar en la biblioteca" title="Buscar (Ctrl K)">
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button type="button" onClick={onHistory} className="relative hidden h-11 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink md:flex">
            <Bookmark className="h-[17px] w-[17px]" />
            Mi espacio
            {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#e8e5ff] px-1 text-[10px] font-bold text-[#56429c]">{count}</span>}
          </button>
          <button type="button" onClick={onCreate} className="button-dark ml-1 !min-h-11 !px-5 !text-[12px]">
            <Sparkles className="h-4 w-4 text-[#d8ff63]" />
            Crear prompt
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button type="button" onClick={onSearch} className="icon-button sm:hidden" aria-label="Buscar">
            <Search className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setMenuOpen((value) => !value)} className="icon-button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={cn("overflow-hidden border-ink/10 bg-paper transition-all duration-300 lg:hidden", menuOpen ? "max-h-[420px] border-t" : "max-h-0")}>
        <nav className="space-y-1 px-5 py-5" aria-label="Navegación móvil">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3 font-display text-lg font-semibold hover:bg-ink/5">
              {link.label}<ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
          <button type="button" onClick={() => { setMenuOpen(false); onHistory(); }} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-display text-lg font-semibold hover:bg-ink/5">
            Mi espacio {count > 0 && <span className="rounded-full bg-[#e8e5ff] px-2 py-1 text-xs">{count}</span>}
          </button>
          <button type="button" onClick={() => { setMenuOpen(false); onCreate(); }} className="button-dark mt-3 w-full">
            <Sparkles className="h-4 w-4 text-[#d8ff63]" /> Crear un prompt
          </button>
        </nav>
      </div>
    </header>
  );
}
