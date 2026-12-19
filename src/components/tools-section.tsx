"use client";

import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Smartphone,
  Palette,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { StarMark } from "@/components/brand";
import { accentColor } from "@/lib/accents";
import { cn } from "@/lib/cn";
import type { ToolId } from "@/lib/tool-config";

type Tool = {
  id: ToolId;
  title: string;
  label: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

const tools: Tool[] = [
  {
    id: "prompts",
    title: "Prompt Lab",
    label: "Generador de prompts",
    description: "Convierte esa idea suelta en instrucciones claras, útiles y listas para pegar en tu IA favorita.",
    icon: WandSparkles,
    accent: "lime",
  },
  {
    id: "social",
    title: "Social Spark",
    label: "TikTok + Instagram",
    description: "Hooks, guiones y calendarios para publicar con intención y decir adiós al bloqueo.",
    icon: Smartphone,
    accent: "violet",
  },
  {
    id: "student",
    title: "Study Mode",
    label: "Herramientas para estudiantes",
    description: "Entiende mejor, prepara exámenes y convierte apuntes interminables en planes que sí puedes seguir.",
    icon: GraduationCap,
    accent: "sky",
  },
  {
    id: "business",
    title: "Founder Desk",
    label: "Asistente para emprendedores",
    description: "Claridad para tu cliente, tus mensajes y los siguientes pasos de tu proyecto.",
    icon: BriefcaseBusiness,
    accent: "peach",
  },
  {
    id: "design",
    title: "Creative Canvas",
    label: "Diseño y contenido",
    description: "Conceptos visuales, direcciones de arte e ideas con una identidad reconocible.",
    icon: Palette,
    accent: "pink",
  },
];

type ToolsSectionProps = {
  onSelect: (tool: ToolId) => void;
  onGuides: () => void;
};

export function ToolsSection({ onSelect, onGuides }: ToolsSectionProps) {
  return (
    <section id="herramientas" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_380px]">
          <div>
            <p className="section-kicker"><span>01</span> Explora la caja</p>
            <h2 className="section-title mt-5 max-w-[760px]">Una herramienta para cada <span className="relative whitespace-nowrap">forma de crear.<svg className="absolute -bottom-1 left-0 w-full text-[#b7e83f]" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8C80 2 190 3 297 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" /></svg></span></h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink/55 lg:justify-self-end lg:text-[15px] lg:leading-7">
            No más tabs infinitas ni instrucciones imposibles. Elige lo que necesitas y empieza por donde estás.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            const featured = index === 0;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onSelect(tool.id)}
                className={cn(
                  "tool-card group relative flex min-h-[290px] flex-col overflow-hidden rounded-[26px] border-[1.5px] border-ink p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[7px_7px_0_#17211b] sm:p-7",
                  featured && "min-h-[350px] bg-ink text-white md:col-span-2",
                  !featured && index === 1 && "min-h-[350px]",
                  index > 1 && "lg:min-h-[280px]",
                )}
                style={!featured ? { backgroundColor: accentColor(tool.accent) } : undefined}
              >
                {featured && <div className="tool-grid pointer-events-none absolute inset-0 opacity-20" />}
                <div className="relative flex items-start justify-between">
                  <span className={cn("grid h-12 w-12 place-items-center rounded-2xl border", featured ? "border-white/20 bg-white/10 text-[#d8ff63]" : "border-ink/15 bg-white/45 text-ink")}>
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  {featured ? (
                    <span className="rounded-full border border-[#d8ff63]/30 bg-[#d8ff63]/10 px-3 py-1.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#d8ff63]">✦ LA MÁS USADA</span>
                  ) : (
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:rotate-45 group-hover:bg-ink group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <div className="relative mt-7">
                  <p className={cn("font-mono text-[9px] font-bold uppercase tracking-[0.16em]", featured ? "text-white/45" : "text-ink/50")}>{tool.label}</p>
                  <h3 className="mt-2 font-display text-[28px] font-semibold tracking-[-0.045em] sm:text-[32px]">{tool.title}</h3>
                  <p className={cn("mt-3 max-w-md text-sm leading-6", featured ? "text-white/60" : "text-ink/65")}>{tool.description}</p>
                </div>

                {featured ? (
                  <div className="relative mt-auto grid gap-2 pt-7 sm:grid-cols-3">
                    {["Cuéntame tu idea", "Le doy estructura", "Tú la haces realidad"].map((step, stepIndex) => (
                      <div key={step} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-3 text-[10px] font-semibold text-white/70 sm:block">
                        <span className="font-mono text-[9px] text-[#d8ff63] sm:mb-2 sm:block">0{stepIndex + 1}</span>
                        <span className="sm:block">{step}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative mt-auto flex items-center gap-2 pt-6 text-[11px] font-bold">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-white"><Check className="h-3 w-3" /></span>
                    Abrir herramienta
                    {featured && <Sparkles className="h-4 w-4" />}
                  </div>
                )}
                {featured && <StarMark className="absolute -bottom-10 -right-8 h-40 w-40 rotate-12 text-white/[0.04]" />}
              </button>
            );
          })}

          <button type="button" onClick={onGuides} className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[26px] border-[1.5px] border-ink bg-[#fff0a6] p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[7px_7px_0_#17211b] sm:p-7 md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10">
            <StarMark className="absolute -right-8 -top-12 h-48 w-48 rotate-12 text-ink/[0.06] transition-transform duration-700 group-hover:rotate-45" />
            <div className="relative flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl border border-ink/15 bg-white/45 sm:grid"><Bot className="h-7 w-7" strokeWidth={1.7} /></span>
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/50">Guías para aprovechar ChatGPT</p>
                <h3 className="mt-2 font-display text-[28px] font-semibold tracking-[-0.045em] sm:text-[32px]">Menos magia. Más método.</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-ink/65">Aprende a dar contexto, pedir formatos útiles e iterar hasta conseguir una respuesta realmente buena.</p>
              </div>
            </div>
            <span className="relative mt-6 inline-flex shrink-0 items-center gap-2 text-xs font-bold lg:mt-0">Ver la guía rápida <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/25 transition-all group-hover:rotate-45 group-hover:bg-ink group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span></span>
          </button>
        </div>
      </div>
    </section>
  );
}
