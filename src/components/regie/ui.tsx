import Link from "next/link";
import { EVENT_STATUS_LABEL, formatShortDate, formatTime } from "@/lib/regie/format";
import type { EventStatus, EventSummary } from "@/lib/regie/types";

export function EventStatusPill({ status }: { status: EventStatus }) {
  const tone = status === "confirme" ? "ok" : status === "option" ? "warn" : "neutral";
  return <span className={`pill ${tone}`}>{EVENT_STATUS_LABEL[status]}</span>;
}

export function Kpis({ items }: { items: { label: string; value: string; alert?: boolean }[] }) {
  return (
    <div className="kpis">
      {items.map((item) => (
        <div key={item.label} className={`panel kpi${item.alert ? " alert" : ""}`}>
          <span className="subtle">{item.label}</span>
          <span className="kpi-value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export function EventList({ events }: { events: EventSummary[] }) {
  if (events.length === 0) {
    return <p className="empty">Aucun événement à venir.</p>;
  }
  return (
    <ul className="list">
      {events.map((event) => {
        const [day, ...month] = formatShortDate(event.startsAt).split(" ");
        return (
          <li key={event.id}>
            <Link href={`/regie/evenements/${event.id}`} className="event-link">
              <span className="event-date" aria-hidden="true">
                <span className="d">{day}</span>
                <span className="m">{month.join(" ")}</span>
              </span>
              <span className="event-info">
                <strong>{event.name}</strong>
                <span className="subtle">
                  {event.venue.name}, {event.venue.city} · show à {formatTime(event.showAt)}
                </span>
              </span>
              <span className="event-meta">
                {event.missingItems > 0 && (
                  <span className="pill warn">
                    {event.missingItems} manque{event.missingItems > 1 ? "s" : ""} de stock
                  </span>
                )}
                <span className="pill neutral">
                  {event.technicianCount} technicien{event.technicianCount > 1 ? "s" : ""}
                </span>
                <EventStatusPill status={event.status} />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
