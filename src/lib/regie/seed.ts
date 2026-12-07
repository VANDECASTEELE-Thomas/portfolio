import { sql } from "drizzle-orm";
import type { Db } from "./db";
import {
  equipment,
  eventEquipment,
  events,
  eventTechnicians,
  technicians,
  venues,
} from "./schema";

/**
 * Date relative à aujourd'hui : les données de démo restent toujours « à venir ».
 * L'heure est donnée en heure de Paris (approximation UTC+1).
 */
function at(dayOffset: number, hour: number, now = new Date()) {
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + dayOffset, hour - 1),
  );
}

/** Vide toutes les tables et recharge les données fictives de la démo. */
export async function resetDemo(db: Db) {
  await db.execute(sql`
    truncate table event_technicians, event_equipment, events, technicians, equipment, venues
    restart identity cascade
  `);

  const v = await db
    .insert(venues)
    .values([
      { name: "Esplanade", city: "Grenoble", lat: 45.195, lng: 5.713, accessNote: "Accès livraison par le portail nord" },
      { name: "Salle polyvalente", city: "Échirolles", lat: 45.146, lng: 5.718, accessNote: "Quai de déchargement à l'arrière" },
      { name: "Halle des expositions", city: "Voiron", lat: 45.364, lng: 5.589, accessNote: "Hauteur sous plafond : 9 m" },
      { name: "Gymnase municipal", city: "Meylan", lat: 45.209, lng: 5.779, accessNote: "Protection de sol obligatoire" },
      { name: "Domaine du château", city: "Uriage", lat: 45.142, lng: 5.83, accessNote: "Chemin étroit : camion de 12 m³ maximum" },
      { name: "Théâtre de verdure", city: "Vizille", lat: 45.078, lng: 5.77, accessNote: "Alimentation électrique 63 A sur place" },
    ])
    .returning({ id: venues.id });

  const g = await db
    .insert(equipment)
    .values([
      { name: "Projecteurs LED wash", category: "Lumière", quantityTotal: 30 },
      { name: "Lyres spot", category: "Lumière", quantityTotal: 10 },
      { name: "Console lumière", category: "Lumière", quantityTotal: 2 },
      { name: "Câbles DMX 10 m", category: "Lumière", quantityTotal: 64 },
      { name: "Écran LED 4 × 3 m", category: "Vidéo", quantityTotal: 1 },
      { name: "Vidéoprojecteurs 10 000 lm", category: "Vidéo", quantityTotal: 3 },
      { name: "Enceintes line array", category: "Son", quantityTotal: 8 },
      { name: "Console son", category: "Son", quantityTotal: 2 },
      { name: "Micros HF", category: "Son", quantityTotal: 12 },
      { name: "Pieds de levage", category: "Structure", quantityTotal: 6 },
    ])
    .returning({ id: equipment.id });

  const t = await db
    .insert(technicians)
    .values([
      { name: "Camille L.", role: "Pupitreuse lumière", skills: ["Lumière", "Pupitre"] },
      { name: "Yanis B.", role: "Technicien vidéo", skills: ["Vidéo", "Mapping"] },
      { name: "Marie R.", role: "Rigging", skills: ["Accroche", "Structure"] },
      { name: "Sam D.", role: "Technicien plateau", skills: ["Plateau", "Lumière"] },
      { name: "Inès K.", role: "Ingénieure son", skills: ["Son", "Mixage"] },
      { name: "Hugo M.", role: "Régisseur général", skills: ["Régie", "Coordination"] },
    ])
    .returning({ id: technicians.id });

  const e = await db
    .insert(events)
    .values([
      { name: "Concert plein air – Festival d'été", client: "Ville (fictif)", venueId: v[0].id, startsAt: at(12, 8), endsAt: at(13, 2), showAt: at(12, 21), status: "confirme" as const },
      { name: "Conférence annuelle", client: "Entreprise (fictif)", venueId: v[1].id, startsAt: at(12, 7), endsAt: at(12, 20), showAt: at(12, 9), status: "confirme" as const },
      { name: "Gala d'entreprise", client: "Groupe industriel (fictif)", venueId: v[2].id, startsAt: at(5, 9), endsAt: at(6, 1), showAt: at(5, 20), status: "confirme" as const },
      { name: "Spectacle de fin d'année", client: "Association scolaire (fictif)", venueId: v[3].id, startsAt: at(20, 13), endsAt: at(20, 23), showAt: at(20, 19), status: "option" as const },
      { name: "Soirée de mariage", client: "Particulier (fictif)", venueId: v[4].id, startsAt: at(27, 10), endsAt: at(28, 3), showAt: at(27, 19), status: "option" as const },
      { name: "Pièce de théâtre", client: "Compagnie (fictif)", venueId: v[5].id, startsAt: at(-3, 14), endsAt: at(-3, 23), showAt: at(-3, 20), status: "termine" as const },
    ])
    .returning({ id: events.id });

  // Le festival et la conférence ont lieu le même jour : les lyres spot y manquent (10 en stock, 12 demandées au total).
  await db.insert(eventEquipment).values([
    { eventId: e[0].id, equipmentId: g[0].id, quantity: 24, prepared: true },
    { eventId: e[0].id, equipmentId: g[2].id, quantity: 1, prepared: true },
    { eventId: e[0].id, equipmentId: g[1].id, quantity: 8 },
    { eventId: e[0].id, equipmentId: g[4].id, quantity: 1 },
    { eventId: e[0].id, equipmentId: g[3].id, quantity: 40 },
    { eventId: e[0].id, equipmentId: g[6].id, quantity: 8 },
    { eventId: e[1].id, equipmentId: g[1].id, quantity: 4 },
    { eventId: e[1].id, equipmentId: g[5].id, quantity: 2, prepared: true },
    { eventId: e[1].id, equipmentId: g[8].id, quantity: 6 },
    { eventId: e[2].id, equipmentId: g[0].id, quantity: 16, prepared: true },
    { eventId: e[2].id, equipmentId: g[5].id, quantity: 1, prepared: true },
    { eventId: e[2].id, equipmentId: g[7].id, quantity: 1 },
    { eventId: e[2].id, equipmentId: g[8].id, quantity: 4 },
    { eventId: e[3].id, equipmentId: g[0].id, quantity: 12 },
    { eventId: e[3].id, equipmentId: g[9].id, quantity: 4 },
    { eventId: e[4].id, equipmentId: g[0].id, quantity: 10 },
    { eventId: e[4].id, equipmentId: g[6].id, quantity: 4 },
    { eventId: e[5].id, equipmentId: g[0].id, quantity: 14, prepared: true },
  ]);

  await db.insert(eventTechnicians).values([
    { eventId: e[0].id, technicianId: t[0].id, status: "confirme" as const },
    { eventId: e[0].id, technicianId: t[1].id, status: "confirme" as const },
    { eventId: e[0].id, technicianId: t[2].id, status: "en_attente" as const },
    { eventId: e[0].id, technicianId: t[3].id, status: "confirme" as const },
    { eventId: e[1].id, technicianId: t[4].id, status: "confirme" as const },
    { eventId: e[1].id, technicianId: t[5].id, status: "en_attente" as const },
    { eventId: e[2].id, technicianId: t[0].id, status: "confirme" as const },
    { eventId: e[2].id, technicianId: t[4].id, status: "confirme" as const },
    { eventId: e[3].id, technicianId: t[3].id, status: "en_attente" as const },
    { eventId: e[5].id, technicianId: t[5].id, status: "confirme" as const },
  ]);
}
