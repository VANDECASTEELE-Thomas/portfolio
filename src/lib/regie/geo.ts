/** Dépôt de matériel (fictif), point de départ de tous les trajets. */
export const DEPOT = { name: "Dépôt", city: "Saint-Martin-d'Hères", lat: 45.167, lng: 5.765 };

const EARTH_RADIUS_KM = 6371;
/** Les routes sont plus longues que la ligne droite : coefficient moyen en zone urbaine. */
const ROAD_FACTOR = 1.3;
/** Vitesse moyenne d'un camion de matériel en agglomération et périphérie. */
const AVERAGE_SPEED_KMH = 45;

type Point = { lat: number; lng: number };

/** Distance à vol d'oiseau entre deux points (formule de haversine), en km. */
export function distanceKm(a: Point, b: Point): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** Estimation du trajet par la route depuis le dépôt. */
export function estimateTrip(to: Point) {
  const roadKm = distanceKm(DEPOT, to) * ROAD_FACTOR;
  const minutes = Math.max(5, Math.round((roadKm / AVERAGE_SPEED_KMH) * 60));
  return { km: Math.round(roadKm), minutes };
}
