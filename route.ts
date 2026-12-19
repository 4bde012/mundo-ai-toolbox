import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { prompts } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { id?: number };
    if (typeof body.id !== "number") {
      return Response.json({ error: "Prompt no válido" }, { status: 400 });
    }

    const [item] = await db
      .update(prompts)
      .set({ uses: sql`${prompts.uses} + 1` })
      .where(eq(prompts.id, body.id))
      .returning({ uses: prompts.uses });

    if (!item) return Response.json({ error: "Prompt no encontrado" }, { status: 404 });
    return Response.json(item);
  } catch {
    return Response.json({ error: "No se pudo registrar la copia" }, { status: 400 });
  }
}
