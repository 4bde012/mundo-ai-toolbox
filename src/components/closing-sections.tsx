"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  Lightbulb,
  Plus,
  Sparkles,
} from "lucide-react";
import { Brand, StarMark } from "@/components/brand";
import { downloadText } from "@/lib/client-utils";
import { cn } from "@/lib/cn";

const guideItems = [
  {
    title: "Dale contexto, no solo órdenes",
    short: "Contexto",
    content: "«Escribe sobre marketing» da una respuesta genérica. Explica quién eres, para quién hablas, qué ya has probado y qué significa un buen resultado para ti.",
    example: "Soy una ceramista, vendo a personas que buscan piezas únicas y quiero…",
  },
  {
    title: "Pide un formato concreto",
    short: "Formato",
    content: "Indica si necesitas una tabla, una lista, un guion o un email. Añade extensión, estructura y criterio de calidad. Cuanto más observable sea el resultado, mejor podrás evaluarlo.",
    example: "Devuélveme 5 ideas en una tabla con hook, desarrollo y CTA de máximo 20 palabras.",
  },
  {
    title: "Itera como en una conversación",
    short: "Iteración",
    content: "No empieces de cero en cada intento. Señala qué funciona, qué sobra y qué quieres cambiar. «Hazlo más cercano y quita la segunda idea» suele ser más útil que «mejóralo».",
    example: "La tercera opción es la mejor. Hazla más breve y con un tono menos formal.",
  },
  {
    title: "Revisa siempre el resultado",
    short: "Criterio",
    content: "La IA puede equivocarse, inventar datos o omitir matices. Contrasta la información importante, aporta tu experiencia y decide tú qué merece publicarse.",
    example: "Antes de usarlo, comprueba cifras, fuentes, nombres y cualquier afirmación factual.",
  },
];

const quickGuide = `MUNDO AI TOOLBOX — GUÍA RÁPIDA PARA CHATGPT

1. DA CONTEXTO
Explica quién eres, qué necesitas, para quién es y qué has probado.

2. DEFINE LA TAREA
Usa un verbo concreto: resume, compara, crea, reescribe, planifica o analiza.

3. PIDE UN FORMATO
Lista, tabla, guion, email, plan por días… Indica también la extensión.

4. AÑADE UN CRITERIO DE CALIDAD
Describe cómo sabrás que la respuesta es útil.

5. ITERA
Señala qué mantener y qué cambiar. No vuelvas a empezar desde cero.

6. REVISA
Contrasta datos y aplica tu criterio antes de publicar o tomar decisiones.

FÓRMULA:
ROL + CONTEXTO + TAREA + FORMATO + CRITERIO + ITERACIÓN

Hecho con Mundo AI Toolbox.`;

export function GuidesSection({ onPractice, onNotify }: { onPractice: () => void; onNotify: (message: string) => void }) {
  const [openItem, setOpenItem] = useState(0);

  function downloadGuide() {
    downloadText("guia-rapida-chatgpt-mundo-ai.txt", quickGuide);
    onNotify("Guía descargada. ¡A ponerla en práctica!");
  }

  return (
    <section id="guias" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="relative mx-auto max-w-[1344px] overflow-hidden rounded-[30px] bg-ink px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="tool-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
        <StarMark className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rotate-12 text-[#d8ff63]/[0.06]" />
        <div className="relative">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <p className="section-kicker !text-white/45"><span className="!border-white/20 !text-[#d8ff63]">03</span> Guía rápida de IA</p>
              <h2 className="mt-5 max-w-[760px] font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.06em]">ChatGPT no es magia.<br /><span className="text-[#d8ff63]">Es una buena conversación.</span></h2>
            </div>
            <span className="hidden rounded-full border border-white/15 px-4 py-2 font-mono text-[9px] tracking-[0.16em] text-white/40 sm:block">CHATGPT / GUÍA 001</span>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
            <div className="border-t border-white/15">
              {guideItems.map((item, index) => {
                const isOpen = openItem === index;
                return (
                  <div key={item.title} className="border-b border-white/15">
                    <button type="button" onClick={() => setOpenItem(isOpen ? -1 : index)} className="flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-6" aria-expanded={isOpen}>
                      <span className="font-mono text-[10px] text-[#d8ff63]">0{index + 1}</span>
                      <span className={cn("flex-1 font-display text-lg font-medium tracking-[-0.025em] transition-colors sm:text-xl", isOpen ? "text-white" : "text-white/60")}>{item.title}</span>
                      <Plus className={cn("h-5 w-5 shrink-0 text-white/45 transition-transform duration-300", isOpen && "rotate-45 text-[#d8ff63]")} />
                    </button>
                    {isOpen && (
                      <div className="animate-fade-up pb-6 pl-8 pr-2 sm:pl-12 sm:pr-10">
                        <p className="text-sm leading-6 text-white/55">{item.content}</p>
                        <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.05] p-4 font-mono text-[10px] leading-5 text-[#d8ff63]/80">EJEMPLO → {item.example}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:pt-2">
              <div className="rounded-[22px] bg-paper p-6 text-ink shadow-[7px_7px_0_#d8ff63] sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/45">Anatomía de un buen prompt</p>
                  <Lightbulb className="h-5 w-5 text-ink/45" />
                </div>
                <div className="mt-6 space-y-2.5">
                  {[
                    ["01", "ROL", "Actúa como un editor senior…", "#e8e5ff"],
                    ["02", "CONTEXTO", "Estoy lanzando mi portfolio…", "#dceeff"],
                    ["03", "TAREA", "Reescribe mi presentación…", "#ffe0d1"],
                    ["04", "FORMATO", "En 3 versiones de 50 palabras…", "#ffe0ec"],
                  ].map(([number, label, example, color]) => (
                    <div key={label} className="relative rounded-xl border border-ink/10 p-4 pl-14" style={{ backgroundColor: color }}>
                      <span className="absolute left-4 top-4 font-mono text-[9px] font-bold text-ink/35">{number}</span>
                      <p className="font-mono text-[9px] font-bold tracking-[0.12em]">{label}</p>
                      <p className="mt-1 text-xs text-ink/60">{example}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-xl bg-ink p-4 text-xs leading-5 text-white/70">
                  <strong className="text-[#d8ff63]">+ Tu criterio.</strong> La mejor respuesta es la que puedes entender, revisar y usar.
                </div>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <button type="button" onClick={downloadGuide} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#d8ff63] px-5 text-[11px] font-bold text-ink transition-transform hover:-translate-y-0.5"><Download className="h-4 w-4" /> Descargar guía</button>
                <button type="button" onClick={onPractice} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-[11px] font-bold text-white transition-colors hover:bg-white/10">Practicar ahora <ArrowUpRight className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function subscribe(event: FormEvent) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "weekly-card" }),
      });
      const data = await response.json() as { message?: string; error?: string };
      if (!response.ok) throw new Error(data.error || "No se pudo suscribir");
      setStatus("success");
      setMessage(data.message || "¡Dentro!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Inténtalo de nuevo.");
    }
  }

  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
      <div className="relative mx-auto grid max-w-[1344px] overflow-hidden rounded-[28px] border-[1.5px] border-ink bg-[#d8ff63] p-7 sm:p-10 lg:grid-cols-[1fr_480px] lg:items-center lg:gap-16 lg:p-12">
        <StarMark className="absolute -bottom-16 -left-12 h-52 w-52 text-ink/[0.06]" />
        <div className="relative">
          <p className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/55"><Sparkles className="h-4 w-4" /> La lista de ideas útiles</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1] tracking-[-0.055em]">Una idea mejor<br />cada semana.</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-ink/60">Un prompt, una herramienta y una idea accionable. Directo al grano, como debe ser.</p>
        </div>
        <div className="relative mt-8 lg:mt-0">
          {status === "success" ? (
            <div className="flex min-h-[92px] items-center gap-4 rounded-2xl border border-ink/15 bg-white/60 p-5">
              <CheckCircle2 className="h-8 w-8 shrink-0" />
              <div><p className="font-display text-lg font-semibold">¡Ya estás dentro!</p><p className="mt-1 text-xs leading-5 text-ink/55">{message}</p></div>
            </div>
          ) : (
            <form onSubmit={subscribe}>
              <label htmlFor="newsletter-email" className="mb-2 block text-[11px] font-bold">Tu mejor email</label>
              <div className="flex flex-col gap-2 rounded-2xl border border-ink/20 bg-white/55 p-2 sm:flex-row sm:rounded-full">
                <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="hola@tuemail.com" className="h-12 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ink/35" />
                <button type="submit" disabled={status === "loading"} className="button-dark shrink-0 disabled:cursor-wait disabled:opacity-60">{status === "loading" ? "Uniendo…" : "Quiero ideas"}<ArrowRight className="h-4 w-4 text-[#d8ff63]" /></button>
              </div>
              <p className={cn("mt-3 text-[10px]", status === "error" ? "font-semibold text-[#9b3428]" : "text-ink/45")}>{message || "Solo ideas útiles. Cero spam. Sin compromiso."}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ onSearch, onHistory, onCreate }: { onSearch: () => void; onHistory: () => void; onCreate: () => void }) {
  return (
    <footer className="border-t border-ink/10 px-5 pb-8 pt-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">
          <div>
            <a href="#inicio" aria-label="Volver al inicio"><Brand /></a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-ink/50">Herramientas sencillas para mentes curiosas. La IA te ayuda. El criterio es tuyo.</p>
          </div>
          <div>
            <p className="footer-title">Explorar</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-xs font-semibold text-ink/55">
              <a className="hover:text-ink" href="#herramientas">Herramientas</a>
              <a className="hover:text-ink" href="#biblioteca">Biblioteca</a>
              <a className="hover:text-ink" href="#guias">Guías de IA</a>
            </div>
          </div>
          <div>
            <p className="footer-title">Tu espacio</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-xs font-semibold text-ink/55">
              <button type="button" className="hover:text-ink" onClick={onHistory}>Prompts guardados</button>
              <button type="button" className="hover:text-ink" onClick={onHistory}>Mi historial</button>
              <button type="button" className="hover:text-ink" onClick={onSearch}>Buscar una idea</button>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white p-5">
            <p className="font-display text-lg font-semibold tracking-tight">¿Empezamos por una idea?</p>
            <p className="mt-2 text-xs leading-5 text-ink/50">No hace falta tenerla clara. Solo tenerla.</p>
            <button type="button" onClick={onCreate} className="mt-4 flex items-center gap-2 text-xs font-bold">Abrir Prompt Lab <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-ink/10 pt-6 text-[10px] font-medium text-ink/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MUNDO AI TOOLBOX</p>
          <p className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Hecho para crear, aprender y avanzar.</p>
        </div>
      </div>
    </footer>
  );
}
