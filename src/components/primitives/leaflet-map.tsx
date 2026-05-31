"use client";

import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

interface LeafletModules {
  MapContainer: React.ElementType;
  TileLayer: React.ElementType;
  Marker: React.ElementType;
  Popup: React.ElementType;
}

export function LeafletMap() {
  const [modules, setModules] = useState<LeafletModules | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const Lmod: any = await import("leaflet");
        // Fix default icon issue
        delete Lmod.Icon.Default.prototype._getIconUrl;
        Lmod.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });

        const RL = await import("react-leaflet");
        setModules({
          MapContainer: RL.MapContainer,
          TileLayer: RL.TileLayer,
          Marker: RL.Marker,
          Popup: RL.Popup,
        });
      } catch (err) {
        console.error("Leaflet load error:", err);
        setError(true);
      }
    })();
  }, []);

  if (!modules) {
    return (
      <div className="w-full h-[400px] rounded-2xl bg-muted flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-8 h-8 text-primary/40 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            {error ? "Could not load map" : "Loading map..."}
          </p>
        </div>
      </div>
    );
  }

  const { MapContainer: MC, TileLayer: TL, Marker: MK, Popup: PP } = modules;
  const position: [number, number] = [0.305, 32.615];

  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden">
      <MC
        center={position}
        zoom={16}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TL
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MK position={position}>
          <PP>
            Ponnus Restaurant <br />
            41D Zimwe Road, Muyenga <br />
            Kampala, Uganda
          </PP>
        </MK>
      </MC>
    </div>
  );
}
