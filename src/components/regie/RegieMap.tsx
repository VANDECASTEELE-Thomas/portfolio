"use client";

import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

export type MapPoint = {
  lat: number;
  lng: number;
  label: string;
  kind: "depot" | "venue";
};

type Props = {
  points: MapPoint[];
  /** Trace une ligne du dépôt vers chaque lieu. */
  showRoutes?: boolean;
};

const COLORS = { depot: "#1c1d21", venue: "#e08a00" };

export default function RegieMap({ points, showRoutes = false }: Props) {
  const bounds: LatLngBoundsExpression = points.map((p) => [p.lat, p.lng]);
  const depot = points.find((p) => p.kind === "depot");

  return (
    <MapContainer
      bounds={bounds}
      boundsOptions={{ padding: [40, 40] }}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {showRoutes &&
        depot &&
        points
          .filter((p) => p.kind === "venue")
          .map((p) => (
            <Polyline
              key={`route-${p.label}`}
              positions={[
                [depot.lat, depot.lng],
                [p.lat, p.lng],
              ]}
              pathOptions={{ color: COLORS.venue, weight: 3, dashArray: "8 6" }}
            />
          ))}
      {points.map((p) => (
        <CircleMarker
          key={`${p.kind}-${p.label}`}
          center={[p.lat, p.lng]}
          radius={p.kind === "depot" ? 8 : 9}
          pathOptions={{ color: "#ffffff", weight: 3, fillColor: COLORS[p.kind], fillOpacity: 1 }}
        >
          <Tooltip>{p.label}</Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
