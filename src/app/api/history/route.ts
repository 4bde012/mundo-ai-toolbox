import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { generatedPrompts } from "@/db/schema";

function validClientId(value: string | null) {
  return value && value.length <= 80 ? value : null;
}

export async function GET(request: Request) {
  const clientId = validClientId(new URL(request.url).searchParams.get("clientId"));
  if (!clientId) return Response.json({ error: "Sesión no válida" }, { status: 400 });

  const items = await db
    .select()
    .from(generatedPrompts)
    .where(eq(generatedPrompts.clientId, clientId))
    .orderBy(desc(generatedPrompts.createdAt))
    .limit(30);

  return Response.json({ items });
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json() as { clientId?: string; id?: number };
    const clientId = validClientId(body.clientId ?? null);
    if (!clientId) return Response.json({ error: "Sesión no válida" }, { status: 400 });

    if (typeof body.id === "number") {
      await db
        .delete(generatedPrompts)
        .where(and(
          eq(generatedPrompts.id, body.id),
          eq(generatedPrompts.clientId, clientId),
        ));
    } else {
      await db.delete(generatedPrompts).where(eq(generatedPrompts.clientId, clientId));
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "No se pudo actualizar el historial" }, { status: 400 });
  }
}
