"use server";

import { eq, not } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "./db";
import { eventEquipment, eventTechnicians } from "./schema";

/** Coche ou décoche « préparé » sur une ligne de matériel. */
export async function togglePrepared(lineId: number, eventId: number) {
  await getDb()
    .update(eventEquipment)
    .set({ prepared: not(eventEquipment.prepared) })
    .where(eq(eventEquipment.id, lineId));
  revalidatePath(`/regie/evenements/${eventId}`);
}

/** Passe un technicien de « en attente » à « confirmé », et inversement. */
export async function toggleAssignment(assignmentId: number, eventId: number) {
  const db = getDb();
  const [current] = await db
    .select({ status: eventTechnicians.status })
    .from(eventTechnicians)
    .where(eq(eventTechnicians.id, assignmentId));
  if (!current) return;

  await db
    .update(eventTechnicians)
    .set({ status: current.status === "confirme" ? "en_attente" : "confirme" })
    .where(eq(eventTechnicians.id, assignmentId));
  revalidatePath(`/regie/evenements/${eventId}`);
  revalidatePath("/regie/equipes");
}
