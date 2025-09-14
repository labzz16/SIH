import React, { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { getReports } from "../utils/storage";

/**
 * Simple hotspot: compute local density and render a CircleMarker with radius proportional to nearby reports
 */
function computeHotspotRadius(center, reports) {
  // count number of reports within 0.01 deg (~1 km) radius — very rough
  const d = 0.02;
  return reports.filter(r => Math.abs(r.lat - center.lat) < d && Math.abs(r.lng - center.lng) < d).length;
}

export default function LiveMap() {
  const reports = getReports();
  const center = reports.length ? { lat: reports[0].lat, lng: reports[0].lng } : { lat: 12.92, lng: 77.64 };

  const hotspots = useMemo(() => {
    // pick candidate hotspots as unique rounded coordinates
    const map = {};
    for (const r of reports) {
      const key = `${r.lat.toFixed(3)}|${r.lng.toFixed(3)}`;
      map[key] = map[key] || { lat: r.lat, lng: r.lng, count: 0 };
      map[key].count++;
    }
    return Object.values(map);
  }, [reports]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Live Map</h1>
      <div className="h-[600px] rounded-xl overflow-hidden shadow">
        <MapContainer center={[center.lat, center.lng]} zoom={12} style={{ height: "100%", width: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {reports.map(r => (
            <CircleMarker key={r.id} center={[r.lat, r.lng]} radius={6} fillOpacity={1} stroke={false} pathOptions={{ color: r.verified ? "green" : "red" }}>
              <Popup>
                <div className="text-sm">
                  <div className="font-semibold">{r.title}</div>
                  <div>{r.description}</div>
                  <div className="text-xs text-gray-600 mt-1">Source: {r.source} · {new Date(r.createdAt).toLocaleString()}</div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

          {hotspots.map((h, idx) => {
            const radius = Math.min(40, 6 + h.count * 3); // visual
            return (
              <CircleMarker key={"hs"+idx} center={[h.lat, h.lng]} radius={radius} pathOptions={{ color: "orange", fillOpacity: 0.15 }} />
            );
          })}
        </MapContainer>
      </div>
      <div className="mt-3 text-sm text-gray-600">Hotspots are computed by aggregating nearby reports (demo).</div>
    </div>
  );
}
