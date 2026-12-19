import { db } from "@/db";
import { subscribers } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { email?: string; source?: string };
    const email = body.email?.trim().toLowerCase().slice(0, 240) ?? "";
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      return Response.json({ error: "Escribe un email válido." }, { status: 400 });
    }

    const inserted = await db
      .insert(subscribers)
      .values({ email, source: body.source?.slice(0, 80) || "homepage" })
      .onConflictDoNothing()
      .returning({ id: subscribers.id });

    return Response.json({
      ok: true,
      message: inserted.length
        ? "¡Dentro! Pronto recibirás ideas frescas."
        : "Ya estabas en la lista. ¡Nos alegra verte por aquí!",
    });
  } catch {
    return Response.json({ error: "No se pudo completar la suscripción." }, { status: 400 });
  }
}
