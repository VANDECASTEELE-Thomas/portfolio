import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventView from "@/components/regie/EventView";
import { getEventDetail } from "@/lib/regie/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

async function load(params: Props["params"]) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) return null;
  return getEventDetail(id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await load(params);
  return { title: event ? `${event.name} – Régie` : "Événement introuvable – Régie" };
}

export default async function EventPage({ params }: Props) {
  const event = await load(params);
  if (!event) notFound();
  return <EventView event={event} />;
}
