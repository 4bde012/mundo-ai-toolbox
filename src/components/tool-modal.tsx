"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Lightbulb,
  LoaderCircle,
  RotateCcw,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { ModalShell } from "@/components/modal-shell";
import { accentColor } from "@/lib/accents";
import { copyText, downloadText, type GeneratedItem } from "@/lib/client-utils";
import { cn } from "@/lib/cn";
import { isToolId, toolConfigs, tones, type ToolId } from "@/lib/tool-config";

const toolAccents: Record<ToolId, string> = {
  prompts: "lime",
  social: "violet",
  student: "sky",
  business: "peach",
  design: "pink",
};

type ToolModalProps = {
  initialTool: ToolId;
  initialContext: string;
  clientId: string;
  onClose: () => void;
  onGenerated: (item: GeneratedItem) => void;
  onNotify: (message: string) => void;
};

export function ToolModal({ initialTool, initialContext, clientId, onClose, onGenerated, onNotify }: ToolModalProps) {
  const [tool, setTool] = useState<ToolId>(initialTool);
  const [goal, setGoal] = useState<string>(toolConfigs[initialTool].goals[0]);
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState<string>("Cercano");
  const [context, setContext] = useState(initialContext);
  const [result, setResult] = useState<GeneratedItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [variation, setVariation] = useState(1);
  const autoStarted = useRef(false);
  const config = toolConfigs[tool];

  const generatePrompt = useCallback(async () => {
    if (loading) return;
    if (context.trim().length < 8) {
      setError("Cuéntanos un poco más: al menos unas palabras sobre tu idea.");
      return;
    }
    if (!clientId) {
      setError("Estamos preparando tu espacio. Inténtalo en un segundo.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool, goal, audience, tone, context, variation, clientId }),
      });
      const data = await response.json() as { item?: GeneratedItem; error?: string };
      if (!response.ok || !data.item) throw new Error(data.error || "No se pudo crear el prompt");
      setResult(data.item);
      onGenerated(data.item);
      setVariation((value) => value + 1);
    } catch (generateError) {
      setError(generateError instanceof Error ? generateError.message : "Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }, [audience, clientId, context, goal, loading, onGenerated, tone, tool, variation]);

  useEffect(() => {
    if (autoStarted.current || !clientId || initialContext.trim().length < 8) return;
    autoStarted.current = true;
    void generatePrompt();
  }, [clientId, generatePrompt, initialContext]);

  function changeTool(nextTool: ToolId) {
    setTool(nextTool);
    setGoal(toolConfigs[nextTool].goals[0]);
    setResult(null);
    setError("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void generatePrompt();
  }

  async function copyResult() {
    if (!result) return;
    await copyText(result.result);
    onNotify("Prompt copiado. Ahora hazlo tuyo.");
  }

  return (
    <ModalShell onClose={onClose} labelledBy="tool-modal-title" className="h-[94dvh] max-w-[1180px] sm:h-[min(860px,92dvh)]">
      <div className="flex min-h-[82px] items-center gap-4 border-b border-ink/10 bg-white px-5 py-4 pr-16 sm:px-7">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-ink/10" style={{ backgroundColor: accentColor(toolAccents[tool]) }}>
          <WandSparkles className="h-5 w-5" />
        </span>
        <div>
          <div className="flex items-center gap-2">
            <h2 id="tool-modal-title" className="font-display text-xl font-semibold tracking-[-0.04em]">{config.name}</h2>
            <span className="rounded-full bg-paper px-2 py-1 font-mono text-[8px] font-bold tracking-wider text-ink/40">GENERADOR</span>
          </div>
          <p className="mt-1 text-[11px] text-ink/45">Tu idea entra. Un prompt con estructura sale.</p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[0.88fr_1.12fr] lg:overflow-hidden">
        <form onSubmit={submit} className="border-b border-ink/10 p-5 sm:p-7 lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-ink/40"><span className="text-ink">01</span> Configura tu idea</div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <label className="field-label">Herramienta
              <select value={tool} onChange={(event) => isToolId(event.target.value) && changeTool(event.target.value)} className="field-input mt-2">
                {(Object.keys(toolConfigs) as ToolId[]).map((id) => <option key={id} value={id}>{toolConfigs[id].shortName}</option>)}
              </select>
            </label>
            <label className="field-label">¿Qué quieres conseguir?
              <select value={goal} onChange={(event) => setGoal(event.target.value)} className="field-input mt-2">
                {config.goals.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <label className="field-label mt-5 block">Cuéntame tu idea <span className="font-normal normal-case tracking-normal text-ink/35">(lo importante)</span>
            <textarea value={context} onChange={(event) => setContext(event.target.value)} maxLength={5000} rows={7} placeholder={config.placeholder} className="field-input mt-2 min-h-[160px] resize-y py-3 leading-6" />
            <span className="mt-1.5 block text-right font-mono text-[8px] font-normal text-ink/30">{context.length}/5000</span>
          </label>

          <label className="field-label mt-2 block">{config.audienceLabel}
            <input value={audience} onChange={(event) => setAudience(event.target.value)} maxLength={240} placeholder={config.audiencePlaceholder} className="field-input mt-2" />
          </label>

          <fieldset className="mt-5">
            <legend className="field-label">Tono de la respuesta</legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {tones.map((item) => (
                <button key={item} type="button" onClick={() => setTone(item)} className={cn("rounded-full border px-3 py-2 text-[10px] font-bold transition-all", tone === item ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/50 hover:border-ink/40")} aria-pressed={tone === item}>{item}</button>
              ))}
            </div>
          </fieldset>

          {error && <p role="alert" className="mt-5 rounded-xl border border-[#d8886f]/30 bg-[#fff0e9] px-4 py-3 text-xs leading-5 text-[#8d3f2d]">{error}</p>}

          <button type="submit" disabled={loading} className="button-primary mt-6 w-full !justify-between disabled:cursor-wait disabled:opacity-60">
            <span className="flex items-center gap-2">{loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : result ? <RotateCcw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}{loading ? "Creando tu prompt…" : result ? "Generar otra versión" : "Crear mi prompt"}</span>
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
          <p className="mt-3 flex items-start gap-1.5 text-[9px] leading-4 text-ink/40"><Check className="mt-0.5 h-3 w-3 shrink-0" /> Se guarda automáticamente en tu espacio. Sin registro.</p>
        </form>

        <div className="min-h-[520px] bg-white p-5 sm:p-7 lg:min-h-0 lg:overflow-y-auto">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-ink/10 pb-4 pr-10">
              <div className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-ink/40"><span className="text-ink">02</span> Tu resultado</div>
              {result && <span className="flex items-center gap-1.5 rounded-full bg-[#eff8df] px-2.5 py-1 text-[8px] font-bold uppercase tracking-wide text-[#4f6d25]"><span className="h-1.5 w-1.5 rounded-full bg-[#6d8f27]" /> Listo para usar</span>}
            </div>

            {loading ? (
              <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-[#f0ffd0] text-ink"><Sparkles className="h-7 w-7 animate-pulse" /><span className="absolute inset-0 animate-ping rounded-2xl border border-[#a8c76a]" /></span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">Dando estructura a tu idea…</h3>
                <p className="mt-2 max-w-xs text-xs leading-5 text-ink/45">Definiendo el contexto, las instrucciones y el formato de entrega.</p>
                <div className="mt-8 w-full max-w-sm space-y-3">{[92, 100, 78, 88].map((width, index) => <div key={index} className="skeleton h-3 rounded-full bg-paper" style={{ width: `${width}%` }} />)}</div>
              </div>
            ) : result ? (
              <div className="animate-fade-up flex flex-1 flex-col pt-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">PROMPT / VERSIÓN {String(Math.max(1, variation - 1)).padStart(2, "0")}</p><h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em]">{result.goal}</h3></div>
                  <div className="flex gap-2">
                    <button type="button" onClick={copyResult} className="icon-button !h-9 !w-9" aria-label="Copiar prompt generado" title="Copiar"><Copy className="h-4 w-4" /></button>
                    <button type="button" onClick={() => { downloadText(`mundo-ai-${result.goal.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`, result.result); onNotify("Prompt descargado en formato TXT."); }} className="icon-button !h-9 !w-9" aria-label="Descargar prompt" title="Descargar TXT"><Download className="h-4 w-4" /></button>
                  </div>
                </div>
                <pre className="prompt-scroll mt-5 max-h-[420px] flex-1 overflow-auto whitespace-pre-wrap rounded-2xl border border-ink/10 bg-paper p-5 font-mono text-[10px] leading-[1.8] text-ink/75 sm:text-[11px]">{result.result}</pre>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={copyResult} className="button-dark flex-1"><Copy className="h-4 w-4 text-[#d8ff63]" /> Copiar prompt</button>
                  <a href="https://chatgpt.com/" target="_blank" rel="noreferrer" onClick={() => { void copyResult(); }} className="button-ghost flex-1 !border-ink/20 !bg-white">Abrir ChatGPT <ExternalLink className="h-3.5 w-3.5" /></a>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center py-14 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-[20px] border border-dashed border-ink/20 bg-paper text-ink/35"><WandSparkles className="h-7 w-7" /></span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.04em]">Tu próximo prompt empieza aquí</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-ink/45">Completa los detalles y te devolveremos una estructura lista para pegar en ChatGPT, Claude o tu IA favorita.</p>
                <div className="mt-7 grid w-full max-w-md grid-cols-3 gap-2">
                  {["Contexto", "Instrucciones", "Formato"].map((item, index) => <div key={item} className="rounded-xl border border-ink/10 bg-paper p-3"><span className="font-mono text-[8px] text-ink/30">0{index + 1}</span><p className="mt-1 text-[10px] font-bold">{item}</p></div>)}
                </div>
                <p className="mt-6 flex max-w-sm items-start gap-2 text-left text-[10px] leading-5 text-ink/40"><Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#8a7a22]" /> Consejo: incluye qué has probado y qué significa un buen resultado para ti.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
