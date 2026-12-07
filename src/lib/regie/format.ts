const TZ = "Europe/Paris";

export function formatDay(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TZ,
  }).format(date);
}

export function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: TZ }).format(
    date,
  );
}

/** « 21 h » ou « 21 h 30 », avec des espaces insécables. */
export function formatTime(date: Date) {
  const [hours, minutes] = new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TZ,
  })
    .format(date)
    .split(":");
  return minutes === "00" ? `${Number(hours)} h` : `${Number(hours)} h ${minutes}`;
}

export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Nombre de jours calendaires entre aujourd'hui et la date (négatif si passée). */
export function daysUntil(date: Date, now = new Date()) {
  const startOfDay = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((startOfDay(date) - startOfDay(now)) / 86_400_000);
}

/** Date du jour au format AAAA-MM-JJ, pour les champs <input type="date">. */
export function toInputDate(date: Date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(date);
}

export const EVENT_STATUS_LABEL = {
  option: "Option",
  confirme: "Confirmé",
  termine: "Terminé",
  annule: "Annulé",
} as const;

export const ASSIGNMENT_STATUS_LABEL = {
  en_attente: "En attente",
  confirme: "Confirmé",
} as const;

export function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .replace(/\./g, "")
    .slice(0, 2)
    .toUpperCase();
}

/** Tri alphabétique français (les lettres accentuées sont rangées avec leur lettre de base). */
const collator = new Intl.Collator("fr", { sensitivity: "base", numeric: true });

export function compareFr(a: string, b: string) {
  return collator.compare(a, b);
}

/** Trie par catégorie puis par nom, dans l'ordre alphabétique français. */
export function byCategoryThenName<T extends { category: string; name: string }>(a: T, b: T) {
  return compareFr(a.category, b.category) || compareFr(a.name, b.name);
}
