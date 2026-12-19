"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Copy,
  Download,
  FileText,
  History,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { ModalShell } from "@/components/modal-shell";
import { accentColor } from "@/lib/accents";
import { copyText, downloadText, type GeneratedItem } from "@/lib/client-utils";
import { cn } from "@/lib/cn";
import type { PromptItem } from "@/lib/prompt-types";
import { isToolId, toolConfigs } from "@/lib/tool-config";

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function SearchModal({ prompts, onClose, onOpen }: { prompts: PromptItem[]; onClose: () => void; onOpen: (prompt: PromptItem) => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const search = normalize(query.trim());
    if (!search) return prompts.filter((prompt) => prompt.featured).slice(0, 5);
    return prompts.filter((prompt) => normalize([prompt.title, prompt.description, prompt.category, ...prompt.tags].join(" ")).includes(search)).slice(0, 7);
  }, [prompts, query]);

  return (
    <ModalShell onClose={onClose} labelledBy="search-modal-title" className="max-w-[680px] self-start sm:mt-[8vh]">
      <div className="border-b border-ink/10 bg-white p-5 pr-16 sm:p-6 sm:pr-16">
        <h2 id="search-modal-title" className="sr-only">Buscar en Mundo AI Toolbox</h2>
        <div className="flex items-center gap-3 rounded-2xl border border-ink/15 bg-paper px-4 focus-within:border-ink focus-within:ring-4 focus-within:ring-[#d8ff63]/25">
          <Search className="h-5 w-5 shrink-0 text-ink/35" />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="¿Qué quieres crear hoy?" className="h-14 min-w-0 flex-1 bg-transparent font-display text-lg font-medium outline-none placeholder:text-ink/30" aria-label="Buscar prompts" />
          <span className="hidden rounded-md border border-ink/10 bg-white px-2 py-1 font-mono text-[8px] text-ink/35 sm:block">ESC</span>
        </div>
      </div>
      <div className="min-h-[280px] overflow-y-auto p-4 sm:p-5">
        <p className="px-2 pb-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/35">{query ? `${results.length} resultados` : "Favoritos para empezar"}</p>
        {results.length > 0 ? (
          <div className="space-y-2">
            {results.map((prompt) => (
              <button key={prompt.id} type="button" onClick={() => onOpen(prompt)} className="group flex w-full items-center gap-4 rounded-2xl border border-transparent p-3 text-left transition-all hover:border-ink/10 hover:bg-white">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ backgroundColor: accentColor(prompt.accent) }}><FileText className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block truncate font-display text-[15px] font-semibold tracking-tight">{prompt.title}</span><span className="mt-1 block truncate text-[10px] text-ink/45">{prompt.category} · {prompt.tags.slice(0, 2).join(" · ")}</span></span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/25 transition-all group-hover:rotate-45 group-hover:text-ink" />
              </button>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[240px] flex-col items-center justify-center text-center">
            <Search className="h-7 w-7 text-ink/25" />
            <p className="mt-4 font-display text-xl font-semibold">No hay resultados para «{query}»</p>
            <p className="mt-2 text-xs text-ink/45">Prueba con «reel», «examen», «ventas» o «diseño».</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-ink/10 bg-white px-6 py-3 text-[9px] text-ink/35"><span>Busca entre {prompts.length} prompts listos para usar</span><span className="hidden sm:block">Ctrl / ⌘ + K</span></div>
    </ModalShell>
  );
}

type HistoryModalProps = {
  items: GeneratedItem[];
  savedPrompts: PromptItem[];
  onClose: () => void;
  onCreate: () => void;
  onOpenPrompt: (prompt: PromptItem) => void;
  onToggleSave: (prompt: PromptItem) => void;
  onDelete: (id: number) => void;
  onClear: () => void;
  onNotify: (message: string) => void;
};

export function HistoryModal({ items, savedPrompts, onClose, onCreate, onOpenPrompt, onToggleSave, onDelete, onClear, onNotify }: HistoryModalProps) {
  const [tab, setTab] = useState<"generated" | "saved">("generated");
  const [confirmClear, setConfirmClear] = useState(false);

  async function copyGenerated(item: GeneratedItem) {
    await copyText(item.result);
    onNotify("Prompt del historial copiado.");
  }

  return (
    <ModalShell onClose={onClose} labelledBy="history-modal-title" className="h-[92dvh] max-w-[600px] sm:ml-auto sm:mr-0 sm:h-[92dvh]">
      <div className="border-b border-ink/10 bg-white px-6 pb-5 pt-7 pr-16">
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-ink/35">Tu rincón creativo</p>
        <h2 id="history-modal-title" className="mt-2 font-display text-3xl font-semibold tracking-[-0.05em]">Mi espacio</h2>
        <p className="mt-2 text-xs text-ink/45">Tus ideas, sin registro y siempre a mano.</p>
        <div className="mt-6 grid grid-cols-2 rounded-full bg-paper p-1">
          <button type="button" onClick={() => setTab("generated")} className={cn("flex min-h-10 items-center justify-center gap-2 rounded-full text-[11px] font-bold transition-all", tab === "generated" ? "bg-ink text-white shadow-sm" : "text-ink/45")}><History className="h-3.5 w-3.5" /> Generados <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[8px]", tab === "generated" ? "bg-white/10" : "bg-white")}>{items.length}</span></button>
          <button type="button" onClick={() => setTab("saved")} className={cn("flex min-h-10 items-center justify-center gap-2 rounded-full text-[11px] font-bold transition-all", tab === "saved" ? "bg-ink text-white shadow-sm" : "text-ink/45")}><Bookmark className="h-3.5 w-3.5" /> Guardados <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[8px]", tab === "saved" ? "bg-white/10" : "bg-white")}>{savedPrompts.length}</span></button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
        {tab === "generated" ? (
          <>
            {items.length > 0 && <div className="mb-3 flex items-center justify-between px-1"><p className="font-mono text-[8px] uppercase tracking-widest text-ink/30">Últimas 30 generaciones</p>{confirmClear ? <span className="flex items-center gap-2 text-[9px] font-bold text-[#9b4b3a]">¿Vaciar todo? <button type="button" onClick={() => { onClear(); setConfirmClear(false); }} className="underline">Sí</button><button type="button" onClick={() => setConfirmClear(false)} className="text-ink/40">No</button></span> : <button type="button" onClick={() => setConfirmClear(true)} className="text-[9px] font-bold text-ink/35 hover:text-[#9b4b3a]">Vaciar historial</button>}</div>}
            {items.length > 0 ? (
              <div className="space-y-3">
                {items.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-ink/10 bg-white p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f0ffd0]"><Sparkles className="h-4 w-4" /></span>
                      <div className="min-w-0 flex-1"><h3 className="font-display text-[15px] font-semibold leading-5 tracking-tight">{item.goal}</h3><p className="mt-1.5 font-mono text-[8px] uppercase tracking-wide text-ink/35">{isToolId(item.tool) ? toolConfigs[item.tool].name : "Prompt Lab"} · {new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short" }).format(new Date(item.createdAt))}</p></div>
                      <button type="button" onClick={() => onDelete(item.id)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/25 transition-colors hover:bg-[#fff0e9] hover:text-[#9b4b3a]" aria-label={`Eliminar ${item.goal}`}><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                    <details className="group mt-3 border-t border-ink/10 pt-3">
                      <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-bold text-ink/45">Ver prompt completo <ArrowRight className="h-3.5 w-3.5 rotate-90 transition-transform group-open:-rotate-90" /></summary>
                      <pre className="prompt-scroll mt-3 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-paper p-4 font-mono text-[9px] leading-5 text-ink/65">{item.result}</pre>
                    </details>
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={() => void copyGenerated(item)} className="flex h-8 flex-1 items-center justify-center gap-2 rounded-full bg-ink text-[9px] font-bold text-white"><Copy className="h-3 w-3 text-[#d8ff63]" /> Copiar</button>
                      <button type="button" onClick={() => { downloadText(`mundo-ai-historial-${item.id}.txt`, item.result); onNotify("Prompt descargado."); }} className="grid h-8 w-9 place-items-center rounded-full border border-ink/10 text-ink/45 hover:text-ink" aria-label="Descargar prompt"><Download className="h-3.5 w-3.5" /></button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <EmptySpace icon={History} title="Todavía no has generado prompts" description="Tu próxima gran idea puede empezar con unas pocas palabras." action="Crear mi primer prompt" onAction={onCreate} />
            )}
          </>
        ) : savedPrompts.length > 0 ? (
          <div className="space-y-3">
            {savedPrompts.map((prompt) => (
              <article key={prompt.id} className="rounded-2xl border border-ink/10 bg-white p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-3 w-3 shrink-0 rounded-full border border-ink/10" style={{ backgroundColor: accentColor(prompt.accent) }} />
                  <div className="min-w-0 flex-1"><p className="font-mono text-[8px] uppercase tracking-widest text-ink/35">{prompt.category}</p><h3 className="mt-1.5 font-display text-[16px] font-semibold leading-5 tracking-tight">{prompt.title}</h3></div>
                  <button type="button" onClick={() => onToggleSave(prompt)} className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[#d8ff63]" aria-label={`Quitar ${prompt.title} de guardados`}><Bookmark className="h-3.5 w-3.5 fill-current" /></button>
                </div>
                <button type="button" onClick={() => onOpenPrompt(prompt)} className="mt-4 flex w-full items-center justify-between rounded-full bg-paper px-4 py-2.5 text-[10px] font-bold transition-colors hover:bg-[#f0ffd0]">Abrir prompt <ArrowUpRight className="h-3.5 w-3.5" /></button>
              </article>
            ))}
          </div>
        ) : (
          <EmptySpace icon={Bookmark} title="Aún no tienes favoritos" description="Marca los prompts que quieras recuperar desde la biblioteca." action="Explorar biblioteca" onAction={() => { onClose(); document.querySelector("#biblioteca")?.scrollIntoView({ behavior: "smooth" }); }} />
        )}
      </div>
      <div className="border-t border-ink/10 bg-white px-6 py-3 text-center text-[9px] leading-4 text-ink/35">Este espacio está vinculado a este navegador.<br />Si borras sus datos, también se borrará el acceso al historial.</div>
    </ModalShell>
  );
}

function EmptySpace({ icon: Icon, title, description, action, onAction }: { icon: typeof History; title: string; description: string; action: string; onAction: () => void }) {
  return (
    <div className="flex min-h-[390px] flex-col items-center justify-center px-6 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-[20px] border border-dashed border-ink/20 bg-white text-ink/30"><Icon className="h-7 w-7" /></span>
      <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.04em]">{title}</h3>
      <p className="mt-3 max-w-xs text-xs leading-6 text-ink/45">{description}</p>
      <button type="button" onClick={onAction} className="button-dark mt-6">{action}<ArrowRight className="h-4 w-4 text-[#d8ff63]" /></button>
    </div>
  );
}
