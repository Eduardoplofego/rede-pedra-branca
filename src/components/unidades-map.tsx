"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { googleMapsUrl, type Unidade } from "@/lib/unidades";

const accentMarker = L.divIcon({
  className: "rpb-marker",
  html: `<span class="rpb-marker__pin"></span><span class="rpb-marker__pulse"></span>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function FlyTo({ coords }: { coords: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (!coords) return;
    map.flyTo(coords, 13, { duration: 1.2 });
  }, [coords, map]);
  return null;
}

type Props = {
  unidades: Unidade[];
  focusSlug?: string | null;
};

export function UnidadesMap({ unidades, focusSlug }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="h-[520px] w-full animate-pulse rounded-sm bg-stone-warm/60" />
    );
  }

  const focused = unidades.find((u) => u.slug === focusSlug);
  const center: [number, number] = focused
    ? focused.coords
    : [-19.95, -40.35]; // central ES

  return (
    <>
      <style>{`
        .leaflet-container { background: var(--background); font-family: var(--font-sans); }
        .leaflet-control-attribution { font-size: 10px; opacity: 0.6; }
        .leaflet-popup-content-wrapper, .leaflet-popup-tip {
          background: var(--surface);
          color: var(--foreground);
          border-radius: 4px;
          box-shadow: 0 14px 30px -10px rgba(0,0,0,0.18);
        }
        .leaflet-popup-content { margin: 14px 16px; font-size: 13px; line-height: 1.5; }
        .leaflet-popup-content strong { font-family: var(--font-display); font-weight: 500; font-size: 15px; }
        .leaflet-popup-close-button { color: var(--muted) !important; }
        .rpb-marker { position: relative; }
        .rpb-marker__pin {
          position: absolute; left: 50%; top: 50%;
          width: 12px; height: 12px;
          margin: -6px 0 0 -6px;
          background: var(--accent);
          border-radius: 999px;
          box-shadow: 0 0 0 3px var(--background), 0 4px 10px rgba(232,93,4,0.4);
        }
        .rpb-marker__pulse {
          position: absolute; left: 50%; top: 50%;
          width: 22px; height: 22px;
          margin: -11px 0 0 -11px;
          border-radius: 999px;
          background: var(--accent);
          opacity: 0.25;
          animation: rpb-pulse 2.4s ease-out infinite;
        }
        @keyframes rpb-pulse {
          0% { transform: scale(0.6); opacity: 0.45; }
          80% { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>

      <MapContainer
        center={center}
        zoom={focused ? 13 : 9}
        scrollWheelZoom={false}
        className="isolate h-[520px] w-full rounded-sm border border-border"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
        />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png"
          pane="overlayPane"
        />
        <FlyTo coords={focused ? focused.coords : null} />
        {unidades.map((u) => (
          <Marker key={u.slug} position={u.coords} icon={accentMarker}>
            <Popup>
              <strong>{u.nome}</strong>
              <br />
              <span style={{ color: "var(--muted)" }}>
                {u.cidade} · {u.bandeira}
              </span>
              <br />
              <a
                href={googleMapsUrl(u)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: 8,
                  color: "var(--accent)",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Abrir no Google Maps ↗
              </a>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </>
  );
}
