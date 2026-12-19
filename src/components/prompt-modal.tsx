"use client";

import { ArrowUpRight, Bookmark, Check, Copy, ExternalLink, Lightbulb } from "lucide-react";
import { ModalShell } from "@/components/modal-shell";
import { accentColor } from "@/lib/accents";
import { formatNumber } from "@/lib/client-utils";
import { cn } from "@/lib/cn";
import type { PromptItem } from "@/lib/prompt-types";

type PromptModalProps = {
  prompt: PromptItem;
  saved: boolean;
  onClose: () => void;
  onToggleSave: (prompt: PromptItem) => void;
  onCopy: (prompt: PromptItem) => void;
};

export function PromptModal({ prompt, saved, onClose, onToggleSave, onCopy }: PromptModalProps) {
  return (
    <ModalShell onClose={onClose} labelledBy="prompt-modal-title" className="max-w-[1040px]">
      <div className="overflow-y-auto">
        <div className="border-b border-ink/10 bg-white px-6 pb-7 pt-8 pr-16 sm:px-9 sm:pt-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink/60" style={{ backgroundColor: accentColor(prompt.accent) }}>{prompt.category}</span>
            <span className="font-mono text-[9px] uppercase tracking-wide text-ink/35">{formatNumber(prompt.uses)} usos</span>
            {prompt.featured && <span className="rounded-full bg-paper px-2.5 py-1 text-[8px] font-bold uppercase tracking-wide text-ink/45">✦ Favorito de la comunidad</span>}
          </div>
          <h2 id="prompt-modal-title" className="mt-5 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{prompt.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/55">{prompt.description}</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_280px]">
          <div className="p-5 sm:p-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-ink/40">Prompt completo</p>
              <span className="text-[9px] text-ink/35">Sustituye lo que está entre [corchetes]</span>
            </div>
            <pre className="prompt-scroll max-h-[480px] overflow-auto whitespace-pre-wrap rounded-2xl border border-ink/10 bg-paper p-5 font-mono text-[11px] leading-[1.85] text-ink/75 sm:p-6">{prompt.content}</pre>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button type="button" onClick={() => onCopy(prompt)} className="button-dark flex-1"><Copy className="h-4 w-4 text-[#d8ff63]" /> Copiar prompt</button>
              <button type="button" onClick={() => onToggleSave(prompt)} className={cn("button-ghost flex-1 !bg-white", saved && "!border-ink !bg-[#f0ffd0]")}><Bookmark className={cn("h-4 w-4", saved && "fill-current")} /> {saved ? "Guardado en mi espacio" : "Guardar para después"}</button>
            </div>
            <a href="https://chatgpt.com/" target="_blank" rel="noreferrer" onClick={() => onCopy(prompt)} className="mt-3 flex items-center justify-center gap-2 text-[10px] font-bold text-ink/45 transition-colors hover:text-ink">Copiar y abrir ChatGPT <ExternalLink className="h-3 w-3" /></a>
          </div>

          <aside className="border-t border-ink/10 bg-white p-6 lg:border-l lg:border-t-0">
            <p className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40"><Lightbulb className="h-4 w-4" /> Cómo usarlo</p>
            <ol className="mt-5 space-y-5">
              {[
                ["Copia la estructura", "Lleva el prompt completo a tu portapapeles."],
                ["Hazlo tuyo", "Sustituye los corchetes con tu contexto real."],
                ["Itera la respuesta", "Pide cambios concretos hasta que encaje."],
              ].map(([title, description], index) => (
                <li key={title} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper font-mono text-[9px] font-bold">{index + 1}</span>
                  <div><p className="text-xs font-bold">{title}</p><p className="mt-1 text-[11px] leading-5 text-ink/45">{description}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-7 rounded-xl bg-[#f0ffd0] p-4 text-[10px] leading-5 text-ink/60"><strong className="mb-1 flex items-center gap-1.5 text-ink"><Check className="h-3.5 w-3.5" /> Recuerda</strong>La IA propone. Tu experiencia y criterio deciden.</div>
            <div className="mt-6">
              <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-ink/35">Etiquetas</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{prompt.tags.map((tag) => <span key={tag} className="rounded-md bg-paper px-2 py-1 text-[9px] font-semibold text-ink/45">#{tag}</span>)}</div>
            </div>
            <button type="button" onClick={onClose} className="mt-7 flex items-center gap-2 text-[10px] font-bold text-ink/45 hover:text-ink">Seguir explorando <ArrowUpRight className="h-3.5 w-3.5" /></button>
          </aside>
        </div>
      </div>
    </ModalShell>
  );
}
