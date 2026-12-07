/**
 * Calcul de disponibilité du matériel, sans base de données : fonctions pures, faciles à tester.
 */

export type ReservationLine = {
  id: number;
  eventId: number;
  equipmentId: number;
  quantity: number;
  startsAt: Date;
  endsAt: Date;
};

type Period = { startsAt: Date; endsAt: Date };

export function overlaps(a: Period, b: Period) {
  return a.startsAt < b.endsAt && b.startsAt < a.endsAt;
}

/** Quantité déjà réservée par d'autres événements qui chevauchent la même période. */
export function reservedElsewhere(line: ReservationLine, allLines: ReservationLine[]) {
  return allLines
    .filter(
      (other) =>
        other.equipmentId === line.equipmentId &&
        other.eventId !== line.eventId &&
        overlaps(other, line),
    )
    .reduce((sum, other) => sum + other.quantity, 0);
}

/** Stock disponible pour cette ligne, et manque éventuel. */
export function lineAvailability(
  line: ReservationLine,
  allLines: ReservationLine[],
  quantityTotal: number,
) {
  const available = Math.max(0, quantityTotal - reservedElsewhere(line, allLines));
  return { available, missing: Math.max(0, line.quantity - available) };
}

/** Quantité réservée sur une période donnée (par exemple une journée). */
export function reservedDuring(
  equipmentId: number,
  period: Period,
  allLines: ReservationLine[],
) {
  return allLines
    .filter((line) => line.equipmentId === equipmentId && overlaps(line, period))
    .reduce((sum, line) => sum + line.quantity, 0);
}
