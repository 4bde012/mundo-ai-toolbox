import { isToolId, toolConfigs, tones, type ToolId } from "@/lib/tool-config";

export type GenerateInput = {
  tool: string;
  goal: string;
  audience: string;
  tone: string;
  context: string;
  variation?: number;
};

const clean = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export function parseGenerateInput(body: unknown): GenerateInput | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const tool = clean(data.tool, 60) || "prompts";
  const goal = clean(data.goal, 180);
  const context = clean(data.context, 5000);
  const clientSafeGoal = goal || (isToolId(tool) ? toolConfigs[tool].goals[0] : "");

  if (!clientSafeGoal || context.length < 8) return null;

  return {
    tool,
    goal: clientSafeGoal,
    audience: clean(data.audience, 240),
    tone: clean(data.tone, 60) || "Cercano",
    context,
    variation: typeof data.variation === "number" ? Math.max(1, data.variation) : 1,
  };
}

export function buildPrompt(input: GenerateInput) {
  const tool: ToolId = isToolId(input.tool) ? input.tool : "prompts";
  const config = toolConfigs[tool];
  const tone = tones.includes(input.tone as (typeof tones)[number])
    ? input.tone
    : "Cercano";
  const goal = config.goals.includes(input.goal as never)
    ? input.goal
    : config.goals[0];
  const audience = input.audience || "Define la audiencia a partir del contexto y haz una pregunta si falta información crítica.";
  const variation = Math.max(1, Math.min(input.variation ?? 1, 20));
  const alternateApproaches = [
    "Explora un enfoque práctico y directo.",
    "Propón una alternativa más creativa y diferencial.",
    "Plantea la solución con un enfoque minimalista y muy fácil de ejecutar.",
  ];

  return `ACTÚA COMO ${config.role.toUpperCase()}.

CONTEXTO
${input.context}

OBJETIVO
${goal}.

AUDIENCIA O DESTINATARIO
${audience}

TONO
${tone}. Mantén un lenguaje natural, preciso y adaptado a quien recibirá la respuesta.

INSTRUCCIONES
${config.instructions.map((instruction, index) => `${index + 1}. ${instruction}`).join("\n")}

ENFOQUE DE ESTA VERSIÓN
${alternateApproaches[(variation - 1) % alternateApproaches.length]}${variation > 1 ? ` Evita repetir la estructura de las versiones anteriores.` : ""}

FORMATO DE ENTREGA
${config.deliverable}

ANTES DE TERMINAR
Revisa que la respuesta responda exactamente al objetivo, no invente datos y sea fácil de poner en práctica. Si falta información imprescindible, haz como máximo tres preguntas antes de continuar.`;
}
