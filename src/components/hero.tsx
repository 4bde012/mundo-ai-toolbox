"use client";

import { FormEvent, useState } from "react";
import { ArrowDown, ArrowRight, Check, Sparkles, WandSparkles } from "lucide-react";
import { StarMark } from "@/components/brand";
import { toolConfigs, type ToolId } from "@/lib/tool-config";
import { cn } from "@/lib/cn";

type HeroProps = {
  promptCount: number;
  onCreate: (tool: ToolId, context?: string) => void;
};

const quickTools: Array<{ id: ToolId; label: string }> = [
  { id: "social", label: "Contenido" },
  { id: "student", label: "Estudios" },
  { id: "business", label: "Negocios" },
  { id: "design", label: "Diseño" },
];

export function Hero({ promptCount, onCreate }: HeroProps) {
  const [tool, setTool] = useState<ToolId>("social");
  const [idea, setIdea] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    onCreate(tool, idea);
  }

  return (
    <>
      <section id="inicio" className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#d8ff63]/25 blur-[100px]" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/60 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70 sm:text-[11px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6d8f27] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6d8f27]" />
              </span>
              Tu caja de herramientas de IA
            </div>

            <h1 className="max-w-[760px] font-display text-[clamp(3.5rem,7.2vw,6.8rem)] font-semibold leading-[0.91] tracking-[-0.075em] text-ink">
              Ideas que sí<br />
              pasan a la
              <span className="relative ml-[0.12em] inline-block whitespace-nowrap">
                <span className="relative z-10">acción.</span>
                <svg className="absolute -bottom-2 left-0 -z-0 h-5 w-full text-[#b7e83f] sm:-bottom-3" viewBox="0 0 340 24" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 16C75 5 183 5 336 11M20 21C112 13 229 12 315 16" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-[570px] text-balance text-[17px] leading-7 text-ink/65 sm:text-lg sm:leading-8">
              Prompts, inspiración y herramientas para crear, estudiar y hacer crecer tu proyecto. <strong className="font-semibold text-ink">Menos pantalla en blanco, más movimiento.</strong>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={() => onCreate("prompts")} className="button-primary group">
                Crear mi primer prompt
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white transition-transform group-hover:rotate-45">
                  <ArrowRight className="h-4 w-4 -rotate-45" />
                </span>
              </button>
              <a href="#herramientas" className="button-ghost group">
                Explorar la toolbox
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold text-ink/50 sm:text-xs">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#658326]" /> {promptCount} prompts listos</span>
              <span className="h-1 w-1 rounded-full bg-ink/25" />
              <span>5 herramientas</span>
              <span className="h-1 w-1 rounded-full bg-ink/25" />
              <span>Gratis, sin registro</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] lg:mx-0 lg:ml-auto">
            <StarMark className="absolute -right-5 -top-10 h-20 w-20 rotate-12 text-[#9b87e8] sm:-right-8" />
            <div className="absolute -bottom-5 -left-3 z-20 -rotate-6 rounded-xl border border-ink bg-[#e8e5ff] px-4 py-3 shadow-[4px_4px_0_#17211b] sm:-left-8">
              <p className="flex items-center gap-2 text-[11px] font-bold text-ink sm:text-xs"><WandSparkles className="h-4 w-4" /> De idea a prompt en segundos</p>
            </div>

            <form onSubmit={submit} className="relative rotate-[1.2deg] rounded-[24px] border-[1.5px] border-ink bg-white p-5 shadow-[9px_9px_0_#17211b] transition-transform duration-500 hover:rotate-0 sm:p-7">
              <div className="flex items-center justify-between border-b border-ink/10 pb-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full border border-ink/30 bg-[#ff8e78]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink/30 bg-[#f5d90a]" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink/30 bg-[#a8d95f]" />
                </div>
                <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-ink/45">PROMPT LAB / 001</span>
                <Sparkles className="h-4 w-4 text-ink/50" />
              </div>

              <div className="pt-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <label htmlFor="hero-idea" className="font-display text-lg font-semibold tracking-[-0.03em] text-ink">¿Qué tienes entre manos?</label>
                  <span className="rounded-md bg-paper px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-wider text-ink/45">{toolConfigs[tool].name}</span>
                </div>
                <p className="mb-4 text-xs leading-5 text-ink/50">Empieza con una idea, aunque todavía esté desordenada.</p>
                <textarea
                  id="hero-idea"
                  value={idea}
                  onChange={(event) => setIdea(event.target.value)}
                  maxLength={500}
                  rows={4}
                  placeholder={toolConfigs[tool].placeholder}
                  className="min-h-[128px] w-full resize-none rounded-2xl border border-ink/15 bg-paper/70 p-4 text-sm leading-6 text-ink outline-none transition placeholder:text-ink/35 focus:border-ink focus:bg-white focus:ring-4 focus:ring-[#d8ff63]/30"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2" aria-label="Elige una categoría">
                {quickTools.map((item) => (
                  <button key={item.id} type="button" onClick={() => setTool(item.id)} className={cn("rounded-full border px-3 py-1.5 text-[10px] font-bold transition-all", tool === item.id ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/55 hover:border-ink/40 hover:text-ink")} aria-pressed={tool === item.id}>
                    {item.label}
                  </button>
                ))}
              </div>

              <button type="submit" className="button-dark group mt-5 w-full !justify-between !px-5">
                <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#d8ff63]" /> Preparar mi prompt</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="mt-3 text-center text-[10px] text-ink/40">No necesitas escribirlo perfecto. Para eso estamos.</p>
            </form>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink bg-ink py-4 text-[#d8ff63]" aria-label="Categorías de Mundo AI Toolbox">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((group) => (
            <div key={group} className="flex items-center" aria-hidden={group === 1}>
              {["PROMPTS", "TIKTOK", "ESTUDIOS", "NEGOCIOS", "DISEÑO", "CHATGPT", "IDEAS"].map((item) => (
                <span key={`${group}-${item}`} className="flex items-center font-display text-sm font-semibold tracking-[0.12em]">
                  <span className="px-7">{item}</span><StarMark className="h-4 w-4" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
