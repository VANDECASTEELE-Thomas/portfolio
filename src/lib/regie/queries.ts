import "server-only";
import { and, asc, eq, gte, ne } from "drizzle-orm";
import { lineAvailability, reservedDuring, type ReservationLine } from "./availability";
import { getDb } from "./db";
import { byCategoryThenName, compareFr, daysUntil } from "./format";
import { equipment, eventEquipment, events, eventTechnicians, technicians, venues } from "./schema";
import type {
  DashboardData,
  EventDetail,
  EventSummary,
  StockRow,
  TechnicianRow,
} from "./types";

type FullLine = ReservationLine & {
  name: string;
  category: string;
  total: number;
  prepared: boolean;
};

/** Toutes les réservations de matériel des événements non annulés. */
async function loadLines(): Promise<FullLine[]> {
  const lines = await getDb()
    .select({
      id: eventEquipment.id,
      eventId: eventEquipment.eventId,
      equipmentId: eventEquipment.equipmentId,
      quantity: eventEquipment.quantity,
      prepared: eventEquipment.prepared,
      startsAt: events.startsAt,
      endsAt: events.endsAt,
      name: equipment.name,
      category: equipment.category,
      total: equipment.quantityTotal,
    })
    .from(eventEquipment)
    .innerJoin(events, eq(eventEquipment.eventId, events.id))
    .innerJoin(equipment, eq(eventEquipment.equipmentId, equipment.id))
    .where(ne(events.status, "annule"));
  // Tri fait en JavaScript : PostgreSQL range « Câbles » après « Console » selon sa collation.
  return lines.sort(byCategoryThenName);
}

function countMissing(eventId: number, lines: FullLine[]) {
  return lines
    .filter((line) => line.eventId === eventId)
    .filter((line) => lineAvailability(line, lines, line.total).missing > 0).length;
}

async function loadTeamCounts() {
  const rows = await getDb()
    .select({ eventId: eventTechnicians.eventId })
    .from(eventTechnicians);
  const counts = new Map<number, number>();
  for (const row of rows) counts.set(row.eventId, (counts.get(row.eventId) ?? 0) + 1);
  return counts;
}

export async function getDashboard(): Promise<DashboardData> {
  const db = getDb();
  const [rows, lines, teamCounts, techs, stock] = await Promise.all([
    db
      .select({ event: events, venue: venues })
      .from(events)
      .innerJoin(venues, eq(events.venueId, venues.id))
      .where(and(ne(events.status, "annule"), gte(events.endsAt, new Date())))
      .orderBy(asc(events.startsAt)),
    loadLines(),
    loadTeamCounts(),
    db.select({ id: technicians.id }).from(technicians),
    db.select({ total: equipment.quantityTotal }).from(equipment),
  ]);

  const upcoming: EventSummary[] = rows.map(({ event, venue }) => ({
    id: event.id,
    name: event.name,
    client: event.client,
    status: event.status,
    startsAt: event.startsAt,
    showAt: event.showAt,
    venue,
    technicianCount: teamCounts.get(event.id) ?? 0,
    missingItems: countMissing(event.id, lines),
  }));

  return {
    upcoming,
    technicianCount: techs.length,
    equipmentPieces: stock.reduce((sum, item) => sum + item.total, 0),
    alertCount: upcoming.filter((event) => event.missingItems > 0).length,
  };
}

export async function getEventDetail(id: number): Promise<EventDetail | null> {
  const db = getDb();
  const [found] = await db
    .select({ event: events, venue: venues })
    .from(events)
    .innerJoin(venues, eq(events.venueId, venues.id))
    .where(eq(events.id, id));
  if (!found) return null;

  const [lines, team] = await Promise.all([
    loadLines(),
    db
      .select({
        assignmentId: eventTechnicians.id,
        name: technicians.name,
        role: technicians.role,
        status: eventTechnicians.status,
      })
      .from(eventTechnicians)
      .innerJoin(technicians, eq(eventTechnicians.technicianId, technicians.id))
      .where(eq(eventTechnicians.eventId, id)),
  ]);
  team.sort((a, b) => compareFr(a.name, b.name));

  const gear = lines
    .filter((line) => line.eventId === id)
    .map((line) => ({
      id: line.id,
      name: line.name,
      category: line.category,
      quantity: line.quantity,
      prepared: line.prepared,
      ...lineAvailability(line, lines, line.total),
    }));

  const { event, venue } = found;
  return {
    id: event.id,
    name: event.name,
    client: event.client,
    status: event.status,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    showAt: event.showAt,
    daysToShow: daysUntil(event.showAt),
    venue,
    technicianCount: team.length,
    missingItems: gear.filter((line) => line.missing > 0).length,
    team,
    gear,
  };
}

/** Stock réservé sur une journée donnée (date au format AAAA-MM-JJ, heure de Paris). */
export async function getStock(day: string): Promise<StockRow[]> {
  const [items, lines] = await Promise.all([
    getDb().select().from(equipment),
    loadLines(),
  ]);
  items.sort((a, b) => byCategoryThenName(a, b));
  const startsAt = new Date(`${day}T00:00:00+01:00`);
  const endsAt = new Date(startsAt.getTime() + 86_400_000);

  return items.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    total: item.quantityTotal,
    reserved: reservedDuring(item.id, { startsAt, endsAt }, lines),
  }));
}

export async function getTechnicians(): Promise<TechnicianRow[]> {
  const db = getDb();
  const [people, assignments] = await Promise.all([
    db.select().from(technicians),
    db
      .select({
        technicianId: eventTechnicians.technicianId,
        status: eventTechnicians.status,
        eventId: events.id,
        eventName: events.name,
        startsAt: events.startsAt,
      })
      .from(eventTechnicians)
      .innerJoin(events, eq(eventTechnicians.eventId, events.id))
      .where(and(ne(events.status, "annule"), gte(events.endsAt, new Date())))
      .orderBy(asc(events.startsAt)),
  ]);

  people.sort((a, b) => compareFr(a.name, b.name));

  return people.map((person) => ({
    id: person.id,
    name: person.name,
    role: person.role,
    skills: person.skills,
    assignments: assignments
      .filter((a) => a.technicianId === person.id)
      .map(({ eventId, eventName, startsAt, status }) => ({ eventId, eventName, startsAt, status })),
  }));
}
