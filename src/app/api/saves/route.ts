import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { promptSaves } from "@/db/schema";

export async function GET(request: Request) {
  const clientId = new URL(request.url).searchParams.get("clientId")?.slice(0, 80);
  if (!clientId) return Response.json({ items: [] });

  const items = await db
    .select({ promptId: promptSaves.promptId })
    .from(promptSaves)
    .where(eq(promptSaves.clientId, clientId));

  return Response.json({ items: items.map((item) => item.promptId) });
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { clientId?: string; promptId?: number };
    const clientId = body.clientId?.trim().slice(0, 80);
    const promptId = body.promptId;
    if (!clientId || typeof promptId !== "number") {
      return Response.json({ error: "Datos no válidos" }, { status: 400 });
    }

    const existing = await db
      .select({ id: promptSaves.id })
      .from(promptSaves)
      .where(and(
        eq(promptSaves.clientId, clientId),
        eq(promptSaves.promptId, promptId),
      ))
      .limit(1);

    if (existing.length > 0) {
      await db.delete(promptSaves).where(eq(promptSaves.id, existing[0].id));
      return Response.json({ saved: false, promptId });
    }

    await db.insert(promptSaves).values({ clientId, promptId }).onConflictDoNothing();
    return Response.json({ saved: true, promptId });
  } catch {
    return Response.json({ error: "No se pudo guardar el prompt" }, { status: 400 });
  }
}
