
"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import type { LatLngExpression } from "leaflet";


interface AreaMapProps {
  region: string;
}

const locations: Record<string, LatLngExpression> = {
  Satara: [17.9237, 73.6586],
  Lonavala: [18.7546, 73.4062],
  Ahmednagar: [19.0948, 74.7480],
};

export default function AreaMap({ region }: AreaMapProps) {
  const position: LatLngExpression =
    locations[region] ?? [19.0760, 72.8777];

  return (
    <MapContainer
      center={position}
      zoom={11}
      scrollWheelZoom={true}
      style={{ height: "350px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position}>
        <Popup>{region}</Popup>
      </Marker>
    </MapContainer>
  );
}
