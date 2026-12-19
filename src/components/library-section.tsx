"use client";

import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowUpRight,
  Bookmark,
  BriefcaseBusiness,
  CheckSquare2,
  Clapperboard,
  Copy,
  GraduationCap,
  Palette,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { accentColor } from "@/lib/accents";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/client-utils";
import { libraryCategories, type PromptItem } from "@/lib/prompt-types";

const categoryIcons: Record<string, LucideIcon> = {
  Contenido: Clapperboard,
  Estudiantes: GraduationCap,
  Negocios: BriefcaseBusiness,
  Diseño: Palette,
  Productividad: CheckSquare2,
};

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

type LibrarySectionProps = {
  prompts: PromptItem[];
  savedIds: Set<number>;
  onToggleSave: (prompt: PromptItem) => void;
  onCopy: (prompt: PromptItem) => void;
  onOpen: (prompt: PromptItem) => void;
};

export function LibrarySection({ prompts, savedIds, onToggleSave, onCopy, onOpen }: LibrarySectionProps) {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const search = normalize(query.trim());
    return prompts.filter((prompt) => {
      const inCategory = category === "Todos"
        || (category === "Guardados" ? savedIds.has(prompt.id) : prompt.category === category);
      const haystack = normalize([prompt.title, prompt.description, prompt.category, ...prompt.tags].join(" "));
      return inCategory && (!search || haystack.includes(search));
    });
  }, [prompts, category, query, savedIds]);

  const visible = showAll || query.trim() ? filtered : filtered.slice(0, 6);
  const filters = [...libraryCategories, "Guardados"];

  function reset() {
    setCategory("Todos");
    setQuery("");
    setShowAll(false);
  }

  return (
    <section id="biblioteca" className="scroll-mt-20 border-y border-ink/10 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_380px]">
          <div>
            <p className="section-kicker"><span>02</span> Biblioteca de prompts</p>
            <h2 className="section-title mt-5 max-w-[750px]">Listos para copiar.<br />Hechos para <span className="font-normal italic text-ink/45">hacer tuyos.</span></h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-md text-sm leading-6 text-ink/55 lg:text-[15px] lg:leading-7">Una colección que crece contigo. Guarda tus favoritos y adapta cada prompt a tu forma de trabajar.</p>
            <div className="relative mt-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por idea, tema o etiqueta…" aria-label="Buscar prompts" className="h-12 w-full rounded-full border border-ink/15 bg-paper pl-11 pr-11 text-xs text-ink outline-none transition placeholder:text-ink/40 focus:border-ink focus:bg-white focus:ring-4 focus:ring-[#d8ff63]/25 lg:w-[380px]" />
              {query && <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full hover:bg-ink/5" aria-label="Limpiar búsqueda"><X className="h-3.5 w-3.5" /></button>}
            </div>
          </div>
        </div>

        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2" aria-label="Filtrar por categoría">
          {filters.map((filter) => {
            const active = category === filter;
            const count = filter === "Guardados" ? savedIds.size : filter === "Todos" ? prompts.length : prompts.filter((prompt) => prompt.category === filter).length;
            return (
              <button key={filter} type="button" onClick={() => { setCategory(filter); setShowAll(false); }} className={cn("flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-bold transition-all", active ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/55 hover:border-ink/40 hover:text-ink")} aria-pressed={active}>
                {filter === "Guardados" && <Bookmark className={cn("h-3.5 w-3.5", active && "fill-[#d8ff63] text-[#d8ff63]")} />}
                {filter}
                <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[8px]", active ? "bg-white/10 text-white/60" : "bg-paper text-ink/40")}>{count}</span>
              </button>
            );
          })}
        </div>

        {visible.length > 0 ? (
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((prompt) => {
              const Icon = categoryIcons[prompt.category] ?? Clapperboard;
              const saved = savedIds.has(prompt.id);
              return (
                <article key={prompt.id} className="group flex min-h-[320px] flex-col rounded-[22px] border border-ink/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_16px_40px_rgba(23,33,27,0.08)]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-ink/65" style={{ backgroundColor: accentColor(prompt.accent) }}>
                      <Icon className="h-3.5 w-3.5" />{prompt.category}
                    </span>
                    <button type="button" onClick={() => onToggleSave(prompt)} className={cn("grid h-9 w-9 place-items-center rounded-full border transition-all", saved ? "border-ink bg-ink text-[#d8ff63]" : "border-ink/10 text-ink/35 hover:border-ink/30 hover:text-ink")} aria-label={saved ? `Quitar ${prompt.title} de guardados` : `Guardar ${prompt.title}`} aria-pressed={saved}>
                      <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                    </button>
                  </div>
                  <button type="button" onClick={() => onOpen(prompt)} className="mt-5 text-left">
                    <h3 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink transition-colors group-hover:text-ink/70">{prompt.title}</h3>
                  </button>
                  <p className="mt-3 line-clamp-3 text-[13px] leading-6 text-ink/55">{prompt.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {prompt.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-md bg-paper px-2 py-1 font-mono text-[8px] font-semibold uppercase tracking-wide text-ink/45">#{tag}</span>)}
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-5">
                    <span className="font-mono text-[9px] uppercase tracking-wide text-ink/35">{formatNumber(prompt.uses)} usos</span>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => onOpen(prompt)} className="grid h-9 w-9 place-items-center rounded-full text-ink/45 transition-colors hover:bg-paper hover:text-ink" aria-label={`Abrir ${prompt.title}`}><ArrowUpRight className="h-4 w-4" /></button>
                      <button type="button" onClick={() => onCopy(prompt)} className="flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-[10px] font-bold text-white transition-colors hover:bg-[#2c3a31]"><Copy className="h-3.5 w-3.5 text-[#d8ff63]" /> Copiar</button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 flex min-h-[320px] flex-col items-center justify-center rounded-[24px] border border-dashed border-ink/20 bg-paper px-6 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-ink/40 shadow-sm">{category === "Guardados" ? <Bookmark className="h-6 w-6" /> : <SearchX className="h-6 w-6" />}</span>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{category === "Guardados" && !query ? "Tu rincón de favoritos está vacío" : "No encontramos esa idea"}</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-ink/50">{category === "Guardados" && !query ? "Pulsa el marcador de cualquier prompt para tenerlo siempre a mano." : "Prueba con otra palabra o explora todas las categorías."}</p>
            <button type="button" onClick={reset} className="button-ghost mt-5 !min-h-10">Ver toda la biblioteca <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        )}

        {!query && filtered.length > 6 && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShowAll((value) => !value)} className="button-ghost group mx-auto">
              {showAll ? "Mostrar menos" : `Ver ${category === "Todos" ? `los ${prompts.length} prompts` : "todos los resultados"}`}
              <ArrowDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
