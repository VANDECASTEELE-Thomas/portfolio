import MapLoader from "@/components/regie/MapLoader";
import { EventList, Kpis } from "@/components/regie/ui";
import { DEPOT } from "@/lib/regie/geo";
import type { DashboardData } from "@/lib/regie/types";

export default function DashboardView({ data }: { data: DashboardData }) {
  const venues = new Map(data.upcoming.map((event) => [event.venue.id, event.venue]));
  const points = [
    { lat: DEPOT.lat, lng: DEPOT.lng, label: `${DEPOT.name} – ${DEPOT.city}`, kind: "depot" as const },
    ...[...venues.values()].map((venue) => ({
      lat: venue.lat,
      lng: venue.lng,
      label: `${venue.name} – ${venue.city}`,
      kind: "venue" as const,
    })),
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <p className="crumb">Tableau de bord</p>
          <h1>Bonjour, voici vos prochains événements</h1>
        </div>
      </div>

      <Kpis
        items={[
          { label: "Événements à venir", value: String(data.upcoming.length) },
          { label: "Techniciens", value: String(data.technicianCount) },
          { label: "Pièces de matériel", value: String(data.equipmentPieces) },
          {
            label: "Événements avec un manque de stock",
            value: String(data.alertCount),
            alert: data.alertCount > 0,
          },
        ]}
      />

      <div className="row">
        <section className="panel" style={{ flex: "2 1 460px" }} aria-labelledby="upcoming-title">
          <div className="panel-head">
            <h2 id="upcoming-title">Événements à venir</h2>
          </div>
          <EventList events={data.upcoming} />
        </section>

        <section
          className="panel"
          style={{ flex: "1 1 320px", overflow: "hidden" }}
          aria-labelledby="map-title"
        >
          <div className="panel-head">
            <h2 id="map-title">Carte des lieux</h2>
            <span className="subtle">Dépôt en noir</span>
          </div>
          <div className="map-box tall">
            <MapLoader points={points} />
          </div>
        </section>
      </div>
    </>
  );
}
