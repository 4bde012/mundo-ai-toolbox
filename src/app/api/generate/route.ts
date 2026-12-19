import { db } from "@/db";
import { generatedPrompts } from "@/db/schema";
import { buildPrompt, parseGenerateInput } from "@/lib/generator";

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const input = parseGenerateInput(body);
    const clientId = typeof body.clientId === "string" ? body.clientId.trim().slice(0, 80) : "";

    if (!input || !clientId) {
      return Response.json(
        { error: "Cuéntanos un poco más tu idea para crear el prompt." },
        { status: 400 },
      );
    }

    const result = buildPrompt(input);
    const [item] = await db
      .insert(generatedPrompts)
      .values({
        clientId,
        tool: input.tool,
        goal: input.goal,
        audience: input.audience,
        tone: input.tone,
        context: input.context,
        result,
      })
      .returning();

    return Response.json({ item }, { status: 201 });
  } catch (error) {
    console.error("No se pudo generar el prompt", error);
    return Response.json(
      { error: "Algo no salió bien. Inténtalo de nuevo en unos segundos." },
      { status: 500 },
    );
  }
}
