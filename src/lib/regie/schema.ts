import {
  boolean,
  doublePrecision,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const eventStatus = pgEnum("event_status", ["option", "confirme", "termine", "annule"]);
export const assignmentStatus = pgEnum("assignment_status", ["en_attente", "confirme"]);

/** Lieux où se déroulent les événements. */
export const venues = pgTable("venues", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  accessNote: text("access_note"),
});

/** Parc de matériel : une ligne par référence, avec la quantité possédée. */
export const equipment = pgTable("equipment", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  quantityTotal: integer("quantity_total").notNull(),
});

/** Techniciens de l'équipe. */
export const technicians = pgTable("technicians", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  skills: text("skills").array().notNull(),
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  client: text("client").notNull(),
  venueId: integer("venue_id")
    .notNull()
    .references(() => venues.id, { onDelete: "restrict" }),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  showAt: timestamp("show_at", { withTimezone: true }).notNull(),
  status: eventStatus("status").notNull().default("option"),
});

/** Matériel réservé pour un événement. */
export const eventEquipment = pgTable("event_equipment", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id")
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),
  equipmentId: integer("equipment_id")
    .notNull()
    .references(() => equipment.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull(),
  prepared: boolean("prepared").notNull().default(false),
});

/** Techniciens affectés à un événement. */
export const eventTechnicians = pgTable("event_technicians", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id")
    .notNull()
    .references(() => events.id, { onDelete: "cascade" }),
  technicianId: integer("technician_id")
    .notNull()
    .references(() => technicians.id, { onDelete: "cascade" }),
  status: assignmentStatus("status").notNull().default("en_attente"),
});
