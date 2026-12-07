"use client";

import dynamic from "next/dynamic";

/** Leaflet a besoin du navigateur : la carte n'est donc pas rendue côté serveur. */
const MapLoader = dynamic(() => import("./RegieMap"), {
  ssr: false,
  loading: () => null,
});

export default MapLoader;
