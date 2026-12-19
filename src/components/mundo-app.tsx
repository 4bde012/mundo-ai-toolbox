"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { GuidesSection, NewsletterSection, SiteFooter } from "@/components/closing-sections";
import { Hero } from "@/components/hero";
import { LibrarySection } from "@/components/library-section";
import { PromptModal } from "@/components/prompt-modal";
import { SiteHeader } from "@/components/site-header";
import { HistoryModal, SearchModal } from "@/components/space-modals";
import { ToolModal } from "@/components/tool-modal";
import { ToolsSection } from "@/components/tools-section";
import { copyText, type GeneratedItem } from "@/lib/client-utils";
import type { PromptItem } from "@/lib/prompt-types";
import type { ToolId } from "@/lib/tool-config";

type ActiveModal = "tool" | "prompt" | "search" | "history" | null;
type Toast = { id: number; message: string } | null;

export function MundoApp({ initialPrompts }: { initialPrompts: PromptItem[] }) {
  const [prompts, setPrompts] = useState(initialPrompts);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [selectedTool, setSelectedTool] = useState<ToolId>("prompts");
  const [toolContext, setToolContext] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<PromptItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set());
  const [history, setHistory] = useState<GeneratedItem[]>([]);
  const [clientId, setClientId] = useState("");
  const [toast, setToast] = useState<Toast>(null);

  const notify = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    setSelectedPrompt(null);
  }, []);

  const openTool = useCallback((tool: ToolId = "prompts", context = "") => {
    setSelectedTool(tool);
    setToolContext(context);
    setSelectedPrompt(null);
    setActiveModal("tool");
  }, []);

  const openPrompt = useCallback((prompt: PromptItem) => {
    setSelectedPrompt(prompt);
    setActiveModal("prompt");
  }, []);

  useEffect(() => {
    let active = true;
    let id = localStorage.getItem("mundo-ai-client-id");
    if (!id) {
      id = typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `mundo-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem("mundo-ai-client-id", id);
    }

    const readyTimer = window.setTimeout(() => {
      if (active) setClientId(id);
    }, 0);

    Promise.all([
      fetch(`/api/saves?clientId=${encodeURIComponent(id)}`).then((response) => response.json()),
      fetch(`/api/history?clientId=${encodeURIComponent(id)}`).then((response) => response.json()),
    ]).then(([savesData, historyData]: [{ items?: number[] }, { items?: GeneratedItem[] }]) => {
      if (!active) return;
      if (Array.isArray(savesData.items)) setSavedIds(new Set(savesData.items));
      if (Array.isArray(historyData.items)) setHistory(historyData.items);
    }).catch((error) => console.error("No se pudo cargar tu espacio", error));

    return () => {
      active = false;
      window.clearTimeout(readyTimer);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSelectedPrompt(null);
        setActiveModal((current) => current === "search" ? null : "search");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const handleGenerated = useCallback((item: GeneratedItem) => {
    setHistory((current) => [item, ...current.filter((existing) => existing.id !== item.id)].slice(0, 30));
  }, []);

  const toggleSave = useCallback(async (prompt: PromptItem) => {
    if (!clientId) {
      notify("Tu espacio se está preparando. Inténtalo en un segundo.");
      return;
    }
    const willSave = !savedIds.has(prompt.id);
    setSavedIds((current) => {
      const next = new Set(current);
      if (willSave) next.add(prompt.id);
      else next.delete(prompt.id);
      return next;
    });

    try {
      const response = await fetch("/api/saves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId, promptId: prompt.id }),
      });
      const data = await response.json() as { saved?: boolean; error?: string };
      if (!response.ok) throw new Error(data.error);
      setSavedIds((current) => {
        const next = new Set(current);
        if (data.saved) next.add(prompt.id);
        else next.delete(prompt.id);
        return next;
      });
      notify(data.saved ? "Guardado en tu espacio." : "Prompt quitado de guardados.");
    } catch {
      setSavedIds((current) => {
        const next = new Set(current);
        if (willSave) next.delete(prompt.id);
        else next.add(prompt.id);
        return next;
      });
      notify("No se pudo actualizar. Inténtalo de nuevo.");
    }
  }, [clientId, notify, savedIds]);

  const copyPrompt = useCallback(async (prompt: PromptItem) => {
    try {
      await copyText(prompt.content);
    } catch {
      notify("No se pudo copiar. Abre el prompt y selecciona el texto.");
      return;
    }

    setPrompts((current) => current.map((item) => item.id === prompt.id ? { ...item, uses: item.uses + 1 } : item));
    setSelectedPrompt((current) => current?.id === prompt.id ? { ...current, uses: current.uses + 1 } : current);
    notify("¡Prompt copiado! Solo falta hacerlo tuyo.");

    try {
      const response = await fetch("/api/copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prompt.id }),
      });
      const data = await response.json() as { uses?: number };
      if (response.ok && typeof data.uses === "number") {
        setPrompts((current) => current.map((item) => item.id === prompt.id ? { ...item, uses: data.uses as number } : item));
      }
    } catch {
      // La copia ya funciona aunque no se pueda actualizar el contador.
    }
  }, [notify]);

  const deleteGenerated = useCallback(async (id: number) => {
    if (!clientId) return;
    try {
      const response = await fetch("/api/history", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId, id }),
      });
      if (!response.ok) throw new Error();
      setHistory((current) => current.filter((item) => item.id !== id));
      notify("Generación eliminada del historial.");
    } catch {
      notify("No se pudo eliminar. Inténtalo de nuevo.");
    }
  }, [clientId, notify]);

  const clearHistory = useCallback(async () => {
    if (!clientId) return;
    try {
      const response = await fetch("/api/history", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId }),
      });
      if (!response.ok) throw new Error();
      setHistory([]);
      notify("Historial vaciado. Tu próxima idea empieza en blanco.");
    } catch {
      notify("No se pudo vaciar el historial.");
    }
  }, [clientId, notify]);

  const savedPrompts = useMemo(() => prompts.filter((prompt) => savedIds.has(prompt.id)), [prompts, savedIds]);
  const scrollToGuides = () => document.querySelector("#guias")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader onSearch={() => setActiveModal("search")} onHistory={() => setActiveModal("history")} onCreate={() => openTool("prompts")} savedCount={savedIds.size} historyCount={history.length} />
      <main>
        <Hero promptCount={prompts.length} onCreate={openTool} />
        <ToolsSection onSelect={(tool) => openTool(tool)} onGuides={scrollToGuides} />
        <LibrarySection prompts={prompts} savedIds={savedIds} onToggleSave={(prompt) => void toggleSave(prompt)} onCopy={(prompt) => void copyPrompt(prompt)} onOpen={openPrompt} />
        <GuidesSection onPractice={() => openTool("prompts")} onNotify={notify} />
        <NewsletterSection />
      </main>
      <SiteFooter onSearch={() => setActiveModal("search")} onHistory={() => setActiveModal("history")} onCreate={() => openTool("prompts")} />

      {activeModal === "tool" && (
        <ToolModal key={`${selectedTool}-${toolContext}`} initialTool={selectedTool} initialContext={toolContext} clientId={clientId} onClose={closeModal} onGenerated={handleGenerated} onNotify={notify} />
      )}
      {activeModal === "prompt" && selectedPrompt && (
        <PromptModal prompt={selectedPrompt} saved={savedIds.has(selectedPrompt.id)} onClose={closeModal} onToggleSave={(prompt) => void toggleSave(prompt)} onCopy={(prompt) => void copyPrompt(prompt)} />
      )}
      {activeModal === "search" && (
        <SearchModal prompts={prompts} onClose={closeModal} onOpen={openPrompt} />
      )}
      {activeModal === "history" && (
        <HistoryModal items={history} savedPrompts={savedPrompts} onClose={closeModal} onCreate={() => openTool("prompts")} onOpenPrompt={openPrompt} onToggleSave={(prompt) => void toggleSave(prompt)} onDelete={(id) => void deleteGenerated(id)} onClear={() => void clearHistory()} onNotify={notify} />
      )}

      {toast && (
        <div key={toast.id} role="status" className="animate-toast fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/10 bg-ink px-5 py-4 text-white shadow-[0_16px_50px_rgba(0,0,0,0.25)] sm:bottom-7">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#d8ff63] text-ink"><CheckCircle2 className="h-4 w-4" /></span>
          <p className="text-xs font-semibold leading-5">{toast.message}</p>
        </div>
      )}
    </div>
  );
}
