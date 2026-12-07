/** Données prêtes à afficher, indépendantes de la base : les composants ne reçoivent que ça. */

export type EventStatus = "option" | "confirme" | "termine" | "annule";
export type AssignmentStatus = "en_attente" | "confirme";

export type VenueView = {
  id: number;
  name: string;
  city: string;
  lat: number;
  lng: number;
  accessNote: string | null;
};

export type EventSummary = {
  id: number;
  name: string;
  client: string;
  status: EventStatus;
  startsAt: Date;
  showAt: Date;
  venue: VenueView;
  technicianCount: number;
  missingItems: number;
};

export type GearLine = {
  id: number;
  name: string;
  category: string;
  quantity: number;
  available: number;
  missing: number;
  prepared: boolean;
};

export type TeamMember = {
  assignmentId: number;
  name: string;
  role: string;
  status: AssignmentStatus;
};

export type EventDetail = EventSummary & {
  endsAt: Date;
  /** Jours avant le show (négatif s'il est passé). */
  daysToShow: number;
  team: TeamMember[];
  gear: GearLine[];
};

export type DashboardData = {
  upcoming: EventSummary[];
  technicianCount: number;
  equipmentPieces: number;
  alertCount: number;
};

export type StockRow = {
  id: number;
  name: string;
  category: string;
  total: number;
  reserved: number;
};

export type TechnicianRow = {
  id: number;
  name: string;
  role: string;
  skills: string[];
  assignments: { eventId: number; eventName: string; startsAt: Date; status: AssignmentStatus }[];
};
