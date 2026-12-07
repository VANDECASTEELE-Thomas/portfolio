import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { lineAvailability, overlaps, reservedDuring, type ReservationLine } from "./availability";
import { byCategoryThenName, formatTime } from "./format";
import { DEPOT, distanceKm, estimateTrip } from "./geo";

/** 12 décembre 2026 à l'heure donnée (UTC). Une heure > 23 déborde sur le lendemain. */
const at = (hour: number) => new Date(Date.UTC(2026, 11, 12, hour));

const LYRES = 2;
const festival: ReservationLine = { id: 1, eventId: 1, equipmentId: LYRES, quantity: 8, startsAt: at(7), endsAt: at(25) };
const conference: ReservationLine = { id: 2, eventId: 2, equipmentId: LYRES, quantity: 4, startsAt: at(6), endsAt: at(19) };
const nextWeek: ReservationLine = { id: 3, eventId: 3, equipmentId: LYRES, quantity: 5, startsAt: at(24 * 7), endsAt: at(24 * 7 + 10) };
const lines = [festival, conference, nextWeek];

describe("overlaps", () => {
  it("détecte deux périodes qui se chevauchent", () => {
    assert.equal(overlaps(festival, conference), true);
  });

  it("ne compte pas deux périodes qui se touchent sans se chevaucher", () => {
    assert.equal(overlaps({ startsAt: at(0), endsAt: at(5) }, { startsAt: at(5), endsAt: at(6) }), false);
  });
});

describe("lineAvailability", () => {
  it("retire le matériel pris par un événement simultané", () => {
    // 10 lyres en stock, 4 prises par la conférence : 6 disponibles pour le festival, qui en veut 8.
    assert.deepEqual(lineAvailability(festival, lines, 10), { available: 6, missing: 2 });
  });

  it("ignore les événements qui ne chevauchent pas la période", () => {
    assert.deepEqual(lineAvailability(nextWeek, lines, 10), { available: 10, missing: 0 });
  });

  it("ne descend jamais sous zéro", () => {
    assert.deepEqual(lineAvailability(conference, lines, 3), { available: 0, missing: 4 });
  });
});

describe("reservedDuring", () => {
  it("additionne les réservations d'une journée", () => {
    assert.equal(reservedDuring(LYRES, { startsAt: at(0), endsAt: at(24) }, lines), 12);
  });
});

describe("trajets", () => {
  it("donne une distance nulle entre un point et lui-même", () => {
    assert.equal(distanceKm(DEPOT, DEPOT), 0);
  });

  it("estime un trajet réaliste du dépôt au centre de Grenoble", () => {
    const trip = estimateTrip({ lat: 45.195, lng: 5.713 });
    assert.ok(trip.km >= 4 && trip.km <= 10, `distance inattendue : ${trip.km} km`);
    assert.ok(trip.minutes >= 5 && trip.minutes <= 20, `durée inattendue : ${trip.minutes} min`);
  });
});

describe("format", () => {
  it("range les mots accentués comme en français", () => {
    const items = [
      { category: "Lumière", name: "Console lumière" },
      { category: "Lumière", name: "Câbles DMX 10 m" },
    ];
    assert.deepEqual(
      items.sort(byCategoryThenName).map((item) => item.name),
      ["Câbles DMX 10 m", "Console lumière"],
    );
  });

  it("écrit les heures à la française", () => {
    // 20 h UTC = 21 h à Paris en décembre.
    assert.equal(formatTime(at(20)), "21 h");
  });
});
