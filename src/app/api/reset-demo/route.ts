import { getDb } from "@/lib/regie/db";
import { resetDemo } from "@/lib/regie/seed";

export const dynamic = "force-dynamic";

/**
 * Appelée chaque nuit par Vercel Cron (voir vercel.json).
 * Vercel envoie automatiquement l'en-tête Authorization: Bearer <CRON_SECRET>.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Non autorisé" }, { status: 401 });
  }

  await resetDemo(getDb());
  return Response.json({ ok: true, resetAt: new Date().toISOString() });
}
