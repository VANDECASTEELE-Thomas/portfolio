import Link from "next/link";
import GearPanel from "@/components/regie/GearPanel";
import MapLoader from "@/components/regie/MapLoader";
import TeamPanel from "@/components/regie/TeamPanel";
import { EventStatusPill, Kpis } from "@/components/regie/ui";
import { capitalize, formatDay, formatTime } from "@/lib/regie/format";
import { DEPOT, estimateTrip } from "@/lib/regie/geo";
import type { EventDetail } from "@/lib/regie/types";

export default function EventView({ event }: { event: EventDetail }) {
  const trip = estimateTrip(event.venue);
  const days = event.daysToShow;
  const pieces = event.gear.reduce((sum, line) => sum + line.quantity, 0);
  const confirmed = event.team.filter((m) => m.status === "confirme").length;

  return (
    <>
      <div className="page-head">
        <div>
          <p className="crumb">
            <Link href="/regie">Tableau de bord</Link> › Fiche événement
          </p>
          <h1>{event.name}</h1>
          <p className="subtle">
            {capitalize(formatDay(event.showAt))} · Montage{" "}
            {formatTime(event.startsAt)} · Show {formatTime(event.showAt)} · Client : {event.client}
          </p>
        </div>
        <EventStatusPill status={event.status} />
      </div>

      <Kpis
        items={[
          { label: "Techniciens confirmés", value: `${confirmed} / ${event.team.length}` },
          { label: "Matériel réservé", value: `${pieces} pièces` },
          {
            label: "Manques de stock",
            value: String(event.missingItems),
            alert: event.missingItems > 0,
          },
          {
            label: days >= 0 ? "Jours avant le show" : "Jours depuis le show",
            value: String(Math.abs(days)),
          },
        ]}
      />

      <div className="row">
        <section
          className="panel"
          style={{ flex: "1 1 380px", overflow: "hidden" }}
          aria-labelledby="place-title"
        >
          <div className="panel-head">
            <h2 id="place-title">Lieu et trajet</h2>
            <span className="subtle">
              {event.venue.name}, {event.venue.city}
            </span>
          </div>
          <div className="map-box">
            <MapLoader
              showRoutes
              points={[
                { lat: DEPOT.lat, lng: DEPOT.lng, label: DEPOT.name, kind: "depot" },
                { lat: event.venue.lat, lng: event.venue.lng, label: event.venue.name, kind: "venue" },
              ]}
            />
          </div>
          <div className="map-caption">
            <span>
              <strong>≈ {trip.km} km</strong> · {trip.minutes} min en camion depuis le dépôt
            </span>
            {event.venue.accessNote && <span>{event.venue.accessNote}</span>}
          </div>
        </section>

        <TeamPanel eventId={event.id} team={event.team} />
      </div>

      <GearPanel eventId={event.id} gear={event.gear} />
    </>
  );
}
